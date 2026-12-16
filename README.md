# Neuros Lite – Figma to Next.js demo

A portfolio demo: a public Figma Community landing page converted to a responsive Next.js site.

**Live demo**: https://neuros-lite-demo.vercel.app

- **Design**: [SaaS Landing Page Template – Neuros Lite](https://www.figma.com/community/file/1297441219263679519) by Khoa (JAK), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This is not a real product.
- **Stack**: Next.js (App Router), React, TypeScript, Tailwind CSS 4
- **Breakpoints**: built and checked against the Figma frames at 1440, 810 and 420 px
- **Light / dark theme**: Figma color variables (Light and Dark modes) mapped to CSS variables and Tailwind tokens

## What was done

- Read Auto Layout values (direction, gap, padding, radius) from Figma and mapped them to Tailwind classes
- Exported icons as SVG; single-color icons use CSS masks so they follow the theme color
- Compared each section with the Figma frame at all three widths and fixed differences (border vs inside stroke, line-height rounding, font width)
- Native HTML where it covers the need: `<details>` for the mobile menu and the FAQ accordion, CSS scroll snap for the testimonial carousel
- Changes from the design are deliberate: partner logos fit the column instead of being cut off at tablet/mobile widths, and a theme toggle was added to the navbar

## Run

```bash
npm install
npm run dev
```
