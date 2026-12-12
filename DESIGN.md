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

- **Teal** (`#009379`): primary accent, key actions, active tab, grade A, "Nilai utama" marker.
- **Royal Blue** (`#3366FF`): grade B and "Tugas rutin" marker.
- **Soft Yellow** (`#FFDF90`): grade C and soft highlights.
- **Coral** (`#FF6250`): grade E (fail) and destructive states.
- **Lavender** (`#BFAFF2`): secondary accent and "Tugas khusus" marker.
- **Grey** (`#C4C4C4`): input borders. The hero band is a light teal tint.

Use the primary accent for actions and active states; distinguish grades by their own color. Keep text on colored surfaces at readable contrast.

Support light and dark themes. Preserve the same color identity while adapting backgrounds, surfaces, text, borders, and muted colors.

# Typography

Use **Poppins** throughout. Follow the typography tokens above. Maintain clear hierarchy without excessive font sizes or weight variation.

# Layout

## Navigation

- Keep the navbar compact.
- Brand: custom icon and `Nilaiku-KKNI` label.
- Actions: GitHub and settings.
- Settings opens a compact popup for theme selection and clearing saved data.

## Page introduction

- Title: `Kalkulator Nilai Akhir Mahasiswa`
- Subtitle: briefly explain its purpose for calculating KKNI student grades.

## Calculator workspace

- Use browser-like tabs around the calculator workspace.
- Each tab has a readable name and close action; the add-tab control sits beside the tabs.
- Distinguish assessment groups through spacing and headings, **not individual cards**.
- Use a responsive grid for the six routine-assignment inputs. Fields must retain comfortable widths and wrap naturally.
- Keep input labels visible. Avoid placeholder text that merely repeats the expected format, such as `/100`.

## Results

- Place the final-grade summary at the top.
- Combine the final score and letter-grade reference into one cohesive component.
- Show letter grades in a continuous horizontal strip:
  - Active grade stays exactly centered.
  - Active grade is bold, strongly colored, and has its own background.
  - Other grades fade progressively with distance from the active grade.
  - Clip grades outside the strip; never wrap them.
  - Higher grades receive brighter visual emphasis.
- Retain the progress bar and place explanatory text below it.
- Put calculation details and formulas behind a dialog.
- Place the share action below the result component, aligned right.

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

Use **shadcn-vue** as the component foundation, customized to match this design system. Use **Lucide** icons consistently, except for the custom navbar brand icon.

- Buttons: clear hierarchy; gold for primary actions.
- Inputs: consistent height, border, radius, and focus state.
- Tabs: compact, browser-like, with clearly visible active state and close controls.
- Dialogs and popovers: subtle elevation and clear separation from the page.
- Feedback states: distinguish success, warning, and error without introducing unrelated accent colors.

# Motion

- Keep transitions subtle and purposeful.
- Animate the grade strip when its active grade changes.
- Avoid bounce, pulse, and decorative motion.
- Respect reduced-motion preferences.

# Do's and Don'ts

**Do**
- Maintain consistent spacing, typography, and component states.
- Use whitespace to establish hierarchy.
- Keep the interface readable and information-focused.
- Customize shadcn-vue components to fit the visual identity.

**Don't**
- Add cards around every section.
- Overuse gold, lavender, shadows, or gradients.
- Use cramped grids or oversized controls.
- Add decorative animations or unnecessary visual elements.
- Introduce colors or styles outside the established design system without a clear purpose.
