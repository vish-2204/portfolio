# Design notes

**Direction:** dark and technical, like a well-designed terminal. The page should feel like the work it describes: measured, verifiable, precise.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#07090c` | page background |
| `--panel` | `rgba(17,22,30,.72)` | cards and panels (with backdrop blur) |
| `--text` / `--muted` | `#e9eef4` / `#94a0b0` | body text / secondary text |
| `--accent` | `#7cf7c3` (mint) | primary actions, success, highlights |
| `--accent-2` | `#9b8cff` (violet) | tool calls, gradients, secondary highlights |
| `--warn` / `--danger` | `#ffb86b` / `#ff7a8a` | partial results / negative verdicts |

Headlines use **Manrope** (800), body uses **DM Sans**, and labels, chips and code use the system monospace stack. Key words in headings get the mint→violet gradient.

## Motion

- Background: a slow particle network that reacts to the pointer and pauses when the tab is hidden.
- Hero: typed role line and a terminal that prints an evaluation run line by line (replay button).
- Sections fade up on scroll; cards lift with a cursor-following spotlight.
- Everything respects `prefers-reduced-motion`.

## Rules when adding content

- Each project card has a small coded visual (no stock images) that shows what the project does.
- Keep claims factual and sourced from the résumé or public GitHub.
- New projects go in both `index.html` (card) and `src/projects.ts` (dialog), and update the filter counts.
