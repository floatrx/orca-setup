#!/bin/bash
# Stop hook: hand the reply's last "Next: `...`" line to the user's input.
#   Orca terminal pane → typed into the terminal input (no Enter).
#   Orca native chat   → queued per session; Right Arrow in that session's empty composer inserts
#                        it (Hammerspoon, ~/.hammerspoon/init.lua).
# No-op outside Orca, when no backticked Next line exists, or on a stop-hook continuation.
input=$(cat)
[ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ] && exit 0

if [ -n "${ORCA_TERMINAL_HANDLE-}" ]; then
  command -v orca >/dev/null 2>&1 || exit 0
  mode=terminal
elif [ -n "${ORCA_AGENT_SESSION_ID-}" ]; then
  mode=chat
else
  exit 0
fi

msg=$(jq -r '.last_assistant_message // empty' <<<"$input")
if [ -z "$msg" ]; then
  transcript=$(jq -r '.transcript_path // empty' <<<"$input")
  [ -f "$transcript" ] || exit 0
  msg=$(tail -n 200 "$transcript" | jq -rs '
    [.[] | select(.type == "assistant") | .message.content[]? | select(.type == "text") | .text]
    | last // empty')
fi

# Variants = the trailing run of "Next: `...`" lines (blank lines allowed between them), one per
# line, in order; Next-looking lines earlier in the reply (examples, code) are ignored. Without a
# trailing run, fall back to the reply's last Next line.
variants=$(printf '%s\n' "$msg" | awk '
  { lines[NR] = $0 }
  END {
    n = 0
    for (i = NR; i >= 1; i--) {
      if (lines[i] ~ /^[[:space:]]*$/) continue
      if (lines[i] !~ /^[[:space:]]*Next:[[:space:]]*`[^`]+`/) break
      found[++n] = lines[i]
    }
    for (i = n; i >= 1; i--) {
      line = found[i]
      sub(/^[[:space:]]*Next:[[:space:]]*`/, "", line)
      sub(/`.*$/, "", line)
      print line
    }
  }')
if [ -z "$variants" ]; then
  variants=$(printf '%s\n' "$msg" | grep -E '^[[:space:]]*Next:[[:space:]]*`[^`]+`' | tail -n 1 \
    | sed -E 's/^[[:space:]]*Next:[[:space:]]*`([^`]+)`.*/\1/')
fi
[ -n "$variants" ] || exit 0
next=$(printf '%s\n' "$variants" | head -n 1)

log="$HOME/.claude/hooks/next-prefill.log"

# Chat: queue the prompt for this session; Hammerspoon (~/.hammerspoon/init.lua) inserts it when
# the user presses Right Arrow in that session's empty composer. Prompts older than a day expire.
if [ "$mode" = chat ]; then
  pending="$HOME/.claude/hooks/next-pending"
  mkdir -p "$pending"
  find "$pending" -maxdepth 1 -type f -mmin +1440 -delete 2>/dev/null
  printf '%s\n' "$variants" > "$pending/$ORCA_AGENT_SESSION_ID"
  echo "$(date '+%F %T') chat=queued $ORCA_AGENT_SESSION_ID [$(printf '%s\n' "$variants" | paste -sd '|' -)]" >> "$log"
  exit 0
fi

# Detach and wait briefly so the text lands after Claude Code returns to its input box.
( sleep 0.6; orca terminal send --terminal "$ORCA_TERMINAL_HANDLE" --text "$next" >/dev/null 2>&1
  echo "$(date '+%F %T') exit=$? $next" >> "$log" ) </dev/null >/dev/null 2>&1 &
exit 0
