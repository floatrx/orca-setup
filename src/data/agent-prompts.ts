import { ORCA_BREW_INSTALL } from "./orca-links";

/** Placeholder replaced with the site origin at copy time, so prompts link to the live files. */
export const SITE_PLACEHOLDER = "{{SITE}}";

export interface AgentPrompt {
  id: string;
  title: string;
  summary: string;
  prompt: string;
}

/** Ready-to-paste prompts that make a coding agent (Claude Code, Codex, …) do each setup step. */
export const AGENT_PROMPTS: AgentPrompt[] = [
  {
    id: "install-all",
    title: "Install the whole Next prefill",
    summary: "Hook, Hammerspoon config, settings.json entry, CLAUDE.md rule — with diffs before writes.",
    prompt: `Set up the Claude Code × Orca "Next" prefill on this Mac.

1. Run \`${ORCA_BREW_INSTALL}\` unless /Applications/Orca.app exists (use the full tap path — the bare "orca" cask is a different app), and \`brew install --cask hammerspoon\` unless /Applications/Hammerspoon.app exists.
2. Download ${SITE_PLACEHOLDER}/files/next-prefill.sh to ~/.claude/hooks/next-prefill.sh and make it executable.
3. Download ${SITE_PLACEHOLDER}/files/init.lua to ~/.hammerspoon/init.lua. If that file already exists, merge the new code into it instead of overwriting, and show me the diff first.
4. Register the hook in ~/.claude/settings.json under hooks.Stop, as in ${SITE_PLACEHOLDER}/files/settings-hook.json. Keep every existing hook. Show me the diff before you write.
5. Append the rule from ${SITE_PLACEHOLDER}/files/claude-md-next-rule.md to ~/.claude/CLAUDE.md, unless an equivalent "Next:" rule is already there.
6. Open System Settings → Privacy & Security → Accessibility and tell me to enable Hammerspoon. Wait for my confirmation.
7. Reload Hammerspoon with \`hs -c 'hs.reload()'\` and report \`hs -c 'return nextAcceptDiagnose()'\`.

Do not edit any other file and do not restart any app except Hammerspoon.`,
  },
  {
    id: "theme",
    title: "Get the iTerm2 Default theme",
    summary: "Saves the Warp-format YAML so Orca can import it.",
    prompt: `Download ${SITE_PLACEHOLDER}/files/iterm2-default.yaml to ~/Downloads/iterm2-default.yaml and check that it is valid YAML with background, foreground and terminal_colors.normal/bright.

Then tell me the manual step: in Orca Settings, open the terminal theme, choose "Import from YAML", pick the file, and select "iTerm2 Default" as the Dark Theme.`,
  },
  {
    id: "rule-only",
    title: "Teach the agent the Next format",
    summary: "Only the response rule — useful on a machine without Orca.",
    prompt: `Add this rule to ~/.claude/CLAUDE.md, in the section about response style: ${SITE_PLACEHOLDER}/files/claude-md-next-rule.md

Keep the wording. If a rule about ending replies with a "Next:" step already exists, replace it and show me the diff.`,
  },
  {
    id: "diagnose",
    title: "Why did → do nothing?",
    summary: "Collects the hook log, the queue and Hammerspoon's own verdict.",
    prompt: `Right Arrow in Orca's chat did not insert my Next prompt. Investigate without changing any file:

1. Run \`hs -c 'return nextAcceptDiagnose()'\` while Orca is frontmost and the composer is focused and empty.
2. Show the last 20 lines of ~/.claude/hooks/next-prefill.log.
3. List ~/.claude/hooks/next-pending/ with modification times.
4. Check that ~/.claude/settings.json registers ~/.claude/hooks/next-prefill.sh under hooks.Stop.

Tell me which condition failed and the smallest fix.`,
  },
  {
    id: "uninstall",
    title: "Remove it cleanly",
    summary: "Undoes every step, nothing else.",
    prompt: `Remove the Claude Code × Orca "Next" prefill:

1. Delete the next-prefill.sh entry from hooks.Stop in ~/.claude/settings.json (keep every other hook; show the diff first).
2. Delete ~/.claude/hooks/next-prefill.sh, ~/.claude/hooks/next-prefill.log and ~/.claude/hooks/next-pending/.
3. Remove the Next-prefill block from ~/.hammerspoon/init.lua (or the whole file if it holds nothing else) and reload Hammerspoon.

Ask before uninstalling Hammerspoon itself.`,
  },
];
