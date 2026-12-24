---
name: modern-web-guidance
description: Local guides to current HTML, CSS and browser APIs, with support notes and fallbacks. Use before writing or reviewing web UI code that could use a newer platform feature (dialog, popover, anchor positioning, view transitions, container queries, forms, passkeys, INP, built-in AI).
---

# Modern web guidance

217 guides live in `library/`, listed with what each one covers in `library/index.md`.

1. Search the index for the feature or the problem, such as `grep -i popover library/index.md`. Do not read the whole index.
2. Read the one to three guides that match. Follow their links to other guides only when you need them.
3. Adapt the pattern to the project's framework and its browser support target. Support notes are as of the commit in `UPSTREAM.json`.
4. When a guide says "Limited availability" or "Origin Trial", use the feature only with its fallback, or when the user accepts the risk.
5. A guide's `npm install` or CDN line is an example for the user's app. Add a dependency only when the user agrees.
6. Never run `modern-web-guidance` from npm. These files replace it.
7. In your reply, credit "Modern Web Guidance, Google Chrome and contributors (CC BY 4.0)" when a guide shaped the code.
