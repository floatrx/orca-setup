--- Orca chat: Right Arrow in an EMPTY composer accepts the active session's queued "Next" prompt;
--- pressing it again (text untouched, caret at the end) swaps in the next variant, cyclically.
--- ~/.claude/hooks/next-prefill.sh (Claude Code Stop hook) queues the variants, one per line, in
--- ~/.claude/hooks/next-pending/<session-id>. Anywhere else the key behaves normally.

require("hs.ipc")
hs.autoLaunch(true)

local HOME = os.getenv("HOME")
local PENDING_DIR = HOME .. "/.claude/hooks/next-pending/"
local LOG = HOME .. "/.claude/hooks/next-prefill.log"
local ORCA_ROOT = HOME .. "/Library/Application Support/orca"
local ORCA_BUNDLE = "com.stablyai.orca"
local COMPOSER_HINT = "Ask anything"
local RIGHT_ARROW = hs.keycodes.map["right"]
--- Orca applies a new AXValue asynchronously (~50 ms) and puts the caret at 0; move it after that.
local CARET_DELAY = 0.12
--- Appended after the prompt so the user can keep typing their own addition.
local CONTINUATION = "; "

--- Appends one line to the shared next-prefill log.
local function note(message)
  local file = io.open(LOG, "a")
  if not file then return end
  file:write(os.date("%Y-%m-%d %H:%M:%S") .. " " .. message .. "\n")
  file:close()
end

--- Returns the whole file as a string, or nil.
local function readFile(path)
  local file = io.open(path, "r")
  if not file then return nil end
  local content = file:read("a")
  file:close()
  return content
end

--- True when at least one session has a queued prompt.
local function hasPending()
  local ok, iterator, state = pcall(hs.fs.dir, PENDING_DIR)
  if not ok or not iterator then return false end
  for name in iterator, state do
    if name:sub(1, 1) ~= "." then return true end
  end
  return false
end

--- Session id behind the focused tab of the active Orca workspace, read from Orca's profile state.
local function activeSession()
  local index = hs.json.decode(readFile(ORCA_ROOT .. "/orca-profile-index.json") or "{}") or {}
  local db = ORCA_ROOT .. "/profiles/" .. (index.activeProfileId or "local-default") .. "/profile-state.db"
  local output, ok = hs.execute(string.format(
    [[/usr/bin/sqlite3 -readonly 'file:%s?mode=ro' "select payload from profile_state_documents where domain='workspaceSession'"]],
    db))
  if not ok or not output or output == "" then return nil end
  local state = hs.json.decode(output)
  if not state then return nil end
  local worktree = (state.activeWorkspaceKey or ""):gsub("^worktree:", "")
  local groupId = (state.activeGroupIdByWorktree or {})[worktree]
  for _, group in ipairs((state.tabGroups or {})[worktree] or {}) do
    if group.id == groupId and group.activeTabId then
      return group.activeTabId:match("^structured%-agent%-session%-(.+)$")
    end
  end
  return nil
end

--- Strips surrounding whitespace; non-strings become "".
local function trim(text)
  return type(text) == "string" and text:match("^%s*(.-)%s*$") or ""
end

--- The focused Orca chat composer and its text ("" when empty — an empty composer reports its
--- placeholder as AXValue), or nil when focus is elsewhere.
local function focusedComposer(app)
  local axApp = hs.axuielement.applicationElement(app)
  local element = axApp and axApp:attributeValue("AXFocusedUIElement")
  if not element or element:attributeValue("AXRole") ~= "AXTextArea" then return nil end
  local placeholder = element:attributeValue("AXPlaceholderValue") or ""
  local description = element:attributeValue("AXDescription") or ""
  if not (placeholder .. description):find(COMPOSER_HINT, 1, true) then return nil end
  local value = trim(element:attributeValue("AXValue"))
  if value == trim(description) or value == trim(placeholder) then value = "" end
  return element, value
end

--- Splits the queue file into its prompt variants, one per line.
local function variantsOf(content)
  local variants = {}
  for line in content:gmatch("[^\n]+") do variants[#variants + 1] = line end
  return variants
end

--- Pending caret move; held here because an unreferenced hs.timer can be collected before it fires.
local caretTimer = nil

--- Puts `text` plus the continuation into the composer and moves the caret to the end once Orca
--- has applied it. Returns the inserted string, or nil.
local function place(composer, text)
  local inserted = text .. CONTINUATION
  if not composer:setAttributeValue("AXValue", inserted) then return nil end
  if caretTimer then caretTimer:stop() end
  caretTimer = hs.timer.doAfter(CARET_DELAY, function()
    pcall(function()
      composer:setAttributeValue("AXSelectedTextRange", { location = utf8.len(inserted) or #inserted, length = 0 })
    end)
  end)
  return inserted
end

--- The last accepted prompt set, so a repeated → can swap in the next variant:
--- { session, variants, index, inserted, placedAt }.
local cycle = nil

--- Electron builds its accessibility tree only on request; ask Orca for it.
local function enableOrcaAccessibility(app)
  local axApp = app and hs.axuielement.applicationElement(app)
  if axApp then axApp:setAttributeValue("AXManualAccessibility", true) end
end

--- Shows "Next i/n" briefly when there is more than one variant to cycle through.
local function badge()
  if cycle and #cycle.variants > 1 then
    hs.alert.closeAll(0)
    hs.alert.show(string.format("Next %d/%d  →", cycle.index, #cycle.variants), 0.8)
  end
end

--- Inserts the active session's first queued variant into Orca's focused empty composer.
--- Returns nil once inserted, otherwise the reason nothing happened.
local function insertNext(app)
  if not hasPending() then return "queue-empty" end
  local composer, value = focusedComposer(app)
  if not composer then
    enableOrcaAccessibility(app)
    return "no-composer"
  end
  if value ~= "" then return "composer-not-empty" end
  local session = activeSession()
  if not session then return "no-active-session" end
  local variants = variantsOf(readFile(PENDING_DIR .. session) or "")
  if #variants == 0 then return "nothing-queued-for " .. session end
  local inserted = place(composer, variants[1])
  if not inserted then return "set-failed" end
  os.remove(PENDING_DIR .. session)
  cycle = { session = session, variants = variants, index = 1, inserted = inserted, placedAt = hs.timer.secondsSinceEpoch() }
  badge()
  note(string.format("chat=accepted %s 1/%d %s", session, #variants, variants[1]))
  return nil
end

--- Swaps the just-inserted variant for the next one while the composer still holds it untouched
--- with the caret at its end. Returns nil once swapped, otherwise the reason it did not.
local function cycleNext(app)
  if not cycle or #cycle.variants < 2 then return "no-variants" end
  local composer, value = focusedComposer(app)
  if not composer then return "no-composer" end
  if value ~= trim(cycle.inserted) then
    cycle = nil
    return "composer-edited"
  end
  local range = composer:attributeValue("AXSelectedTextRange")
  local caretSettling = hs.timer.secondsSinceEpoch() - cycle.placedAt < CARET_DELAY * 3
  if not caretSettling and (not range or range.location ~= utf8.len(cycle.inserted)) then
    return "caret-not-at-end"
  end
  if activeSession() ~= cycle.session then return "other-session" end
  cycle.index = cycle.index % #cycle.variants + 1
  local inserted = place(composer, cycle.variants[cycle.index])
  if not inserted then return "set-failed" end
  cycle.inserted = inserted
  cycle.placedAt = hs.timer.secondsSinceEpoch()
  badge()
  note(string.format("chat=cycled %s %d/%d %s", cycle.session, cycle.index, #cycle.variants, cycle.variants[cycle.index]))
  return nil
end

--- Key handler: returns true to swallow the Right Arrow once a prompt is inserted or swapped.
local function acceptNext(event)
  if event:getKeyCode() ~= RIGHT_ARROW then return false end
  local flags = event:getFlags()
  if flags.cmd or flags.alt or flags.shift or flags.ctrl then return false end
  local app = hs.application.frontmostApplication()
  if not app or app:bundleID() ~= ORCA_BUNDLE then return false end
  return cycleNext(app) == nil or insertNext(app) == nil
end

--- Diagnostics from the shell: `hs -c 'return nextAcceptDiagnose()'` — what a → press would do now.
function nextAcceptDiagnose()
  local app = hs.application.get(ORCA_BUNDLE)
  local cycleReason = cycleNext(app)
  if cycleReason == nil then return "cycled" end
  return "cycle: " .. cycleReason .. " | insert: " .. (insertNext(app) or "inserted")
end

nextAcceptTap = hs.eventtap.new({ hs.eventtap.event.types.keyDown }, acceptNext)
nextAcceptTap:start()

nextAcceptWatchdog = hs.timer.doEvery(5, function()
  if not nextAcceptTap:isEnabled() then nextAcceptTap:start() end
end)

orcaActivationWatcher = hs.application.watcher.new(function(_, event, app)
  if event == hs.application.watcher.activated and app and app:bundleID() == ORCA_BUNDLE then
    enableOrcaAccessibility(app)
  end
end)
orcaActivationWatcher:start()
enableOrcaAccessibility(hs.application.get(ORCA_BUNDLE))
