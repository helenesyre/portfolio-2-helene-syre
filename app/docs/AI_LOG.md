# AI LOG

## Color palette in global CSS

**Tool used:** Claude Code (Claude Opus 5.5) in VS Code

**Date:** 10 December 2026

**Purpose:** Add all my colors to my global CSS as Tailwind color variables. I gave the AI a screenshot of the palette: Saffron, Crimson, Bluebell, Navy, White, Dark gray and Black, each with shades 50–900.

**Outcome:** The AI read the hex codes from the screenshot and added them to the `@theme` block in `globals.css` as Tailwind color variables (for example `--color-saffron-500`).

It also pointed out that plain `bg-white` and `text-black` still give Tailwind's pure white and black, not my palette colors.

**After using AI:** I looked over fast to see if the colors were correctly added to the `@theme` block in `globals.css` and confirmed that they were.

---

## Logo.tsx file structure

**Tool used:** Claude Code (Claude Opus 5.5) in VS Code

**Date:** 10 December 2026

**Purpose:** Ask whether I should make two different files for my logo: one regular `Logo` and one `DarkLogo`.

**Outcome:** The AI recommended keeping one file with one component. It suggested one `Logo` component with `textColor` and `accentColor` props (defaults `#F0F0F0` and `#60B0FF`), for example `<Logo textColor="#111" accentColor="#111" />` for a dark version. Another option was to use `fill="currentColor"` and set the color with a Tailwind class like `<Logo className="text-black" />`.

**After using AI:** I decided to follow the AI's recommendation and keep only one `Logo` component. I removed `DarkLogo` and added optional `textColor`, `accentColor` and `className` props. Each path uses its prop as the fill and falls back to the original color if no prop is given (`textColor ?? "#F0F0F0"` and `accentColor ?? "#60B0FF"`). I didn't use `fill="currentColor"`, so the colors are set through the props and not through Tailwind text classes.

I also gave the SVG a responsive size with Tailwind (`h-8 md:h-10 w-auto`) and added any extra classes from the `className` prop.

---

## Primary button gradient and glow

**Tool used:** Claude Code (Claude Opus 5.5) in VS Code

**Date:** 11 December 2026

**Purpose:** I had got my gradient background and blue glow code to work from copy and pasting it from my Figma code. I also added a hover effect with transition, easing and duration but it wouldn't animate the gradient smoothly, so I asked the AI for a solution.

I also had added a glow with `hover:shadow-bluebell-500/60`, but it only showed underneath the button rather than around it. So I asked the AI how to make the glow go around the whole button.

**Outcome:** The fade didn't work because browsers can't animate gradients. The AI moved the gradient to a `before:` layer behind the text that starts invisible (`before:opacity-0`) and fades in on hover (`hover:before:opacity-100`), with its own `before:transition-opacity before:ease-in before:duration-300`. It added `relative isolate` to keep the layer inside the button and behind the text.

I had changed the glow to `hover:shadow-bluebell-500/60`, but it only showed underneath. The AI explained that the shape came from the `hover:shadow-md` that all buttons share, and that the color class only changes its color. It replaced it with `hover:shadow-[0_0_12px_0_rgb(96_176_255/0.6)]!`, which has no offset, so the glow goes around the whole button. The `!` makes it win over `hover:shadow-md`.

**After using AI:** I updated the primary button's color class to remove the `hover:shadow-[0_0_12px_0_rgb(96_176_255/0.6)]!` and the `hover:shadow-md` for the glow effect.

The gradient fade now works smoothly with the `before:` layer, and the glow has been removed.

---

## About page SVG width and height errors

**Tool used:** Claude Code (Claude Opus 5.5) in VS Code

**Date:** 13 December 2026

**Purpose:** I was getting width and height errors for SVGs on the About page. I had some idea that it was because I used "auto" for the width and height attributes in the SVGs.

**Outcome:** The AI confirmed that using "auto" for the width and height attributes in SVGs can cause errors because the browser expects numeric values. It recommended either specifying explicit numeric width and height values or using CSS to control the size.

**After using AI:** I accepted the AI's recommended height numbers based of my width numbers. I looked over to see if it looked correct and the SVGs now display without any width or height errors.

---
