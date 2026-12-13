# Vishakha Bisen — Portfolio

The personal portfolio of Vishakha Bisen, Software Engineer at Ethara AI, covering LLM evaluation, agentic AI, RL environments and LLM fine-tuning.

A dark, terminal-inspired single page built with TypeScript and Vite. No framework, no backend and no API keys; fonts are hosted locally.

## Run locally

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production output in dist/
npm run preview  # serve the production build
npm test         # Playwright tests
```

`dist/` is a static site and can be hosted anywhere (Render Static Site, Vercel, Netlify, GitHub Pages).

## Sections

1. **Hero:** "I make AI agents prove it." with a typed role line and an animated agent-evaluation terminal over an interactive node-network background.
2. **Work:** four tabs for the Ethara AI role: coding-agent evaluation, multimodal benchmarking, RL environments and LLM fine-tuning.
3. **Projects:** filterable cards with detail dialogs: Pip (AI purchasing agent, live), RL environments, Fake News Detector and Taskly.
4. **Open source:** GitHub profile `@vish-2204` and public repositories.
5. **Skills & education**, then **contact** (email, LinkedIn, GitHub, résumé).

The printable résumé lives at `public/resume.html`.

## Files

- `index.html`: page structure and content
- `src/style.css`: the design system and all styles
- `src/main.ts`: interactions (typer, terminal, background, tabs, filters, dialog, menu)
- `src/projects.ts`: project details shown in the dialogs
- `tests/site.spec.ts`: end-to-end tests

## Accessibility and motion

Keyboard-operable tabs, filters, menu and dialog; visible focus styles; and full support for `prefers-reduced-motion` (the terminal and role render instantly and the background stops moving).

## Content sources

Professional and project details come from Vishakha Bisen's résumé (December 2026). The GitHub avatar, bio and repository list come from the public profile at github.com/vish-2204.
