---
name: modern-web-guidance
description: Local guides to current HTML, CSS and browser APIs, with support notes and fallbacks. Use before writing or reviewing web UI code that could use a newer platform feature (dialog, popover, anchor positioning, view transitions, container queries, forms, passkeys, INP, built-in AI).
---

# Modern web guidance

217 guides live in `library/`, listed with what each one covers in `library/index.md`.

1. Search the index for the feature or the problem, such as `grep -i popover library/index.md`. Do not read the whole index. When the index has no match, search the text with `grep -ril <term> library/`.
2. Read the one to three guides that match. Follow their links to other guides only when you need them.
3. Adapt the pattern to the project's framework and its browser support target. Support notes are as of the commit in `../../UPSTREAM.json`.
4. Without a support policy from the user, only "Baseline Widely available" features are safe without a fallback. For anything else, including "Newly available", "Limited availability" and "Origin Trial", follow the guide's fallback. A policy from the user (such as "Safari 17.4+" or "no fallbacks") replaces this default.
5. A guide's `npm install` or CDN line is an example for the user's app. Add a dependency only when the user agrees.
6. Never run `modern-web-guidance` from npm. These files replace it.
7. In your reply, credit "Modern Web Guidance, Google Chrome and contributors (CC BY 4.0)" when a guide shaped the code.
