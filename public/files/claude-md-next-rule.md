**Always end a response with the suggested next step written as a ready-to-send prompt.**
Put it last, in the user's voice, phrased so it can be copy-pasted (or retyped) verbatim as the
next message — not as a question to answer or a menu to pick from. Imperative, concrete, one
prompt per line. If there is genuinely nothing to do next, say so instead of inventing a step.

**Up to 3 variants, the FIRST one is the recommended step.** Offer more than one only when the
paths genuinely differ (continue vs. switch task vs. verify) — never three rewordings of the same
step. Each variant is its own `Next:` line, and together they are the LAST lines of the reply:

```
Next: `commit and push`
Next: `run the e2e suite before committing`
Next: `switch to the sandbox setup from todo.md`
```

Why the format is strict: a Stop hook (`~/.claude/hooks/next-prefill.sh`) queues the trailing run
of `` Next: `…` `` lines. In an Orca terminal it types the first one into the input; in Orca native
chat Right Arrow in the empty composer inserts it and each further → cycles to the next variant
(Hammerspoon, `~/.hammerspoon/init.lua`). A `Next:` line that is not backticked, not at the end, or
spans several lines is not picked up.
