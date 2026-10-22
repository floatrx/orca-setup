export interface DemoReply {
  text: string;
  next: string[];
}

export const OPENING_PROMPT = "import the iTerm2 Default theme and make the chat match the terminal";

/** Scripted assistant replies; the first answers the opening prompt, the rest loop on each send. */
export const DEMO_REPLIES: DemoReply[] = [
  {
    text: "Imported “iTerm2 Default” and turned on Match terminal interface — the chat is black now.",
    next: ["commit the theme change", "screenshot the chat for the slides", "show me the YAML"],
  },
  {
    text: "Committed `feat: iTerm2 Default theme` on main.",
    next: ["push it", "open a PR for review"],
  },
  {
    text: "Pushed to origin/main.",
    next: ["what's next on the todo list?"],
  },
  {
    text: "Next on the list: enable the Claude Code sandbox.",
    next: ["set up the sandbox from the plan", "show me the plan first", "remind me tomorrow"],
  },
];
