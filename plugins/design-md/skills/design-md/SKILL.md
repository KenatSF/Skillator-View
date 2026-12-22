---
name: design-md
description: Give a project a visual direction by picking one of 134 ready DESIGN.md files (Linear, Stripe, Vercel, Notion, Apple and others) and adapting it. Use when the user says "make it look like X", asks for a style reference, or starts UI work in a project with no DESIGN.md.
---

# design-md

A `DESIGN.md` at the project root is what impeccable, hallmark and antislop read for direction. This skill supplies one.

1. If the project already has `DESIGN.md` or `design.md`, stop and use it. Replace it only when the user asks.
2. Read [library/index.md](library/index.md). It has one line per site. Do not open the library files to browse. Each one is about 30 KB.
3. Choose. When the user named a site, take that one. Otherwise pick three that fit the product's job and audience, say why in a line each, and recommend one. If nobody can answer, take your recommendation and say so.
4. Read the chosen file in full. Write the project's `DESIGN.md` from it: keep the scale, spacing, component rules and contrast relationships.
5. Replace what belongs to the other company: its name, logo, slogans, custom typeface and exact brand colour. The result should share a structure with the reference and not pass for that company's site.
6. Put `Reference: <slug>, from VoltAgent/awesome-design-md` in the file so the next reader knows where the values came from.

These files are other people's readings of public sites, so they can be out of date. For a pixel-exact match with a live page or a screenshot, use `antislop:antislop-pixel` instead.
