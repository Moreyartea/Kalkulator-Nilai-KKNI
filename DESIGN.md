---
version: alpha
name: Nilaiku-KKNI
description: Visual design guidelines for Nilaiku-KKNI.

colors:
  primary: "#BFAFF2"
  secondary: "#009379"
  background: "#FAF9FE"
  surface: "#FFFFFF"
  text: "#1D2321"

typography:
  body:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Poppins
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  heading:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  display:
    fontFamily: Poppins
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2

spacing:
  base: 4px
  control: 12px
  group: 24px

rounded:
  small: 6px
  control: 10px
  card: 12px
  container: 16px

---

# Overview

Nilaiku-KKNI is a student-facing academic grade calculator. Its visual identity is **Professional & Clean**: structured, approachable, and academic without looking like a generic SaaS dashboard.

# Colors

- **Lavender** (`#BFAFF2`): primary accent, key actions, brand icon, hero band tint, "Tugas rutin" marker.
- **Teal** (`#009379`): secondary accent, active tab, grade B, success text, "Nilai utama" marker.
- **Soft Yellow** (`#FFDF90`): grade A and soft highlights.
- **Royal Blue** (`#3366FF`): grade C and focus rings.
- **Coral** (`#FF6250`): grade E (fail), destructive states, "Tugas khusus" marker.
- **Grey** (`#C4C4C4`): input borders.
- **Ink** (`#1D2321`): text on light surfaces; dark theme uses a near-black tinted background with off-white text. The brand icon's "A+" is always navy (`#18193F`) because it sits on the lavender circle.

Colors are defined once as CSS variables in `src/assets/main.css` (`--primary`, `--grade-a`..`--grade-e` with `-fg` text colors, `--section-*`, `--hero`, `--tab-accent`) and reused through Tailwind tokens. Do not hard-code palette values in components.

Use the primary accent for actions and active states; distinguish grades and assessment groups by their own colors, one color per meaning. Keep text on colored surfaces at readable contrast.

Support light and dark themes. Preserve the same color identity while adapting backgrounds, surfaces, text, borders, and muted colors.

# Typography

Use **Poppins** throughout. Follow the typography tokens above. Maintain clear hierarchy without excessive font sizes or weight variation.

# Layout

## Navigation

- Keep the navbar compact.
- Brand: custom "A+" icon (`src/lib/brandIcon.ts`, also used by the favicon and the share card) and `Nilaiku-KKNI` label.
- Actions: GitHub and settings.
- Settings opens a compact popup for theme selection and clearing saved data (two-step confirmation).

## Page introduction

- Title: `Kalkulator Nilai Akhir Mahasiswa`
- Subtitle: briefly explain its purpose for calculating KKNI student grades.
- The navbar and introduction sit on a hero band whose tint fades into the page background. This is the only gradient; the workspace overlaps its bottom edge.

## Calculator workspace

- Use browser-like tabs around the calculator workspace.
- Each tab is one course, with a readable name and close action; the add-tab control sits beside the tabs. The active tab has a colored top edge.
- Distinguish assessment groups through spacing and headings, **not individual cards**. Each heading carries a small colored marker bar.
- Use a responsive grid for the six routine-assignment inputs. Fields must retain comfortable widths and wrap naturally.
- Keep input labels visible. Avoid placeholder text that merely repeats the expected format, such as `/100`.

## Results

- Place the final-grade summary at the top.
- Combine the final score and letter-grade reference into one cohesive component.
- Show letter grades in a continuous horizontal strip:
  - Active grade stays exactly centered.
  - Active grade is bold, strongly colored, and has its own background in that grade's color.
  - Other grades fade progressively with distance from the active grade.
  - Clip grades outside the strip; never wrap them.
  - Higher grades receive brighter visual emphasis.
- Retain the progress bar (filled with the active grade's color, with threshold markers) and place explanatory text below it.
- Put calculation details and formulas behind a dialog.
- Place the share action below the result component, aligned right. It opens a dialog previewing a PNG result card that can be shared, copied, or downloaded.

## Responsive behavior

- Preserve hierarchy and comfortable spacing at every viewport.
- Allow tabs and input grids to adapt without compressing their contents.
- Prevent horizontal overflow except inside the grade strip.

# Shapes & Surfaces

- Use the `rounded` tokens consistently.
- Prefer thin, subtle borders over shadows.
- Reserve soft shadows for dialogs and popovers.
- Avoid nested cards and unnecessary containers.

# Components

Use **shadcn-vue** as the component foundation, customized to match this design system. Use **Lucide** icons consistently, except for the custom navbar brand icon and the GitHub mark (Lucide has no brand icons).

- Buttons: clear hierarchy; the primary accent (lavender, dark text) for primary actions.
- Inputs: consistent height, border, radius, and focus state.
- Tabs: compact, browser-like, with clearly visible active state and close controls.
- Dialogs and popovers: subtle elevation and clear separation from the page.
- Feedback states: distinguish success, warning, and error without introducing unrelated accent colors.

# Motion

- Keep transitions subtle and purposeful.
- Animate the grade strip when its active grade changes.
- Avoid bounce, pulse, and decorative motion.
- Respect reduced-motion preferences: transitions and animations are disabled globally under `prefers-reduced-motion`.

# Do's and Don'ts

**Do**
- Maintain consistent spacing, typography, and component states.
- Use whitespace to establish hierarchy.
- Keep the interface readable and information-focused.
- Customize shadcn-vue components to fit the visual identity.

**Don't**
- Add cards around every section.
- Overuse any single accent color, shadows, or gradients.
- Use cramped grids or oversized controls.
- Add decorative animations or unnecessary visual elements.
- Introduce colors or styles outside the established design system without a clear purpose.
