# Functional Requirements Specification (FRS) - KKNI Score Calculator

## 1. Introduction

This document defines the Functional Requirements Specification (*FRS*) for **Nilaiku-KKNI**, a web application that calculates students' final grades (*Nilai Akhir*, NA) based on the Indonesian National Qualifications Framework (KKNI) curriculum. It supports these assessment components: Attendance, Mid-Term Exam (UTS), Final Exam (UAS), Routine Assignments (TR), CBR (Critical Book Review), CJR (Critical Journal Review), PKSEID (Idea Engineering), MR (Mini Research), and PR (Project).

This application is a rewrite of the legacy single-file calculator. Calculation rules in section 3.2 and 3.3 are carried over from it unchanged.

---

## 2. System Scope

The system runs entirely on the client side (browser) using Vue 3 (Composition API, `<script setup>`), strict TypeScript, Tailwind CSS, and shadcn-vue. It has no backend. The only persistence is `localStorage`:

| Key | Content |
| --- | --- |
| `kkni_theme` | `light` or `dark` |
| `kkni_workspace` | Course tabs, their inputs, and the active tab |

Visual and interaction design is defined in `DESIGN.md`.

---

## 3. Functional Requirements

### 3.1. Assessment Input & Component Management

* **FR-01: Primary Grade Input**
  * Numeric inputs for **Attendance (F1)**, **Mid-Term Exam (F2)**, and **Final Exam (F3)**, valid range `0`-`100`.
* **FR-02: Dynamic Routine Assignment (TR) Columns**
  * A new course starts with **6** TR columns.
  * Users can add a TR column and remove any TR column. The last remaining column cannot be removed.
  * Columns are labelled `TR1`, `TR2`, ... and renumber after a removal.
* **FR-03: Special Assignment Input (F4)**
  * Separate inputs for CBR, CJR, PKSEID (Idea Engineering), MR (Mini Research), and PR (Project).
  * Every score input (including TR) is nullable: a blank or non-numeric value is *inactive* and excluded from weighting. `0` is a valid, active value.

### 3.2. Grade Calculation Engine

* **FR-04: Routine Assignment Average**
  * The average of all *filled* TR columns. If none is filled, the average is inactive (not `0`).
* **FR-05: Weights & Active Components**
  * Final grade: `NA = 0.05·F1 + 0.20·F2 + 0.25·F3 + 0.50·F4`.
  * F4 is the weighted combination of its sub-components:

    | Component | Weight in F4 |
    | --- | --- |
    | Average TR | 5% |
    | CBR | 5% |
    | CJR | 10% |
    | PKSEID | 10% |
    | MR | 30% |
    | PR | 40% |

  * Only active components are counted. Their weights are renormalised by the sum of active weights, at both levels (inside F4, then across F1, F2, F3, F4). Example: only `F1 = 80` gives `NA = 80`; only `PR = 94` gives `F4 = 94` and `NA = 94`.
  * With no active component, `NA = 0` and the result is in the "waiting for input" state.
* **FR-06: Input Range Validation**
  * Values below `0` are corrected to `0` and above `100` to `100` as the user types. The calculation clamps too.

### 3.3. Grade & Graduation Conversion

* **FR-07: Grade Letter Conversion**
  * The *unrounded* `NA` is compared with these thresholds (no D grade):

    | Letter | NA | Predicate | Status |
    | --- | --- | --- | --- |
    | A | ≥ 85 | Sangat Baik | Lulus |
    | B | ≥ 75 | Baik | Lulus |
    | C | ≥ 65 | Cukup | Lulus |
    | E | < 65 | Kurang | Tidak lulus |

* **FR-08: Graduation Status**
  * Pass when the grade is A, B, or C (`NA ≥ 65`). The predicate is shown as `Sangat Baik (Lulus)`, `Baik (Lulus)`, `Cukup (Lulus)`, or `Kurang / Tidak Lulus`. With no input, the status reads "Menunggu input".

---

### 3.4. Visual Interface & Calculation Results

* **FR-09: Result Summary Update**
  * Final score (2 decimals), letter grade, predicate, and pass/fail status update in real time on every input change.
* **FR-10: Graphical Indicators**
  * The letter-grade strip animates to the active grade and the progress bar width follows `NA` (clamped to `0`-`100`). Both are coloured by the active grade.

---

### 3.5. Utilities & User Features

* **FR-11: Calculation Breakdown Dialog**
  * A dialog shows every component with its value, weight, and points, plus the formula. Points of F4 sub-components are on the F4 scale (they sum to F4). The TR row shows how many assignments were counted.
* **FR-12: Manual Calculate**
  * The "Hitung & lihat hasil" button smooth-scrolls to the result summary and briefly highlights it (instant scroll under reduced motion).
* **FR-13: Fill Demo Data**
  * Fills the active course with sample data: F1 `100`, F2 `88`, F3 `92`, CBR `86`, CJR `90`, PKSEID `88`, MR `92`, PR `94`, and TR `90`, `88`, `95` (the TR columns are set to these 3). Expected result: `NA = 91.53`, grade A.
* **FR-14: Reset Form**
  * Clears all inputs of the active course and keeps its TR column count.
* **FR-15: Copy Summary**
  * The breakdown dialog can copy a plain-text summary (course name, formula, all inputs, F4, NA, letter, and predicate) to the clipboard.
* **FR-16: Toast Notifications**
  * A temporary toast confirms or reports actions: demo data loaded, form cleared, summary or image copied, saved data cleared, and copy or share failures.
* **FR-17: Theme (Dark / Light)**
  * The initial theme follows `prefers-color-scheme` unless a saved preference exists. Settings offers a light and a dark option, and the choice is saved.

### 3.6. Workspace & Sharing

* **FR-18: Course Tabs**
  * Each tab is one course with its own inputs and an editable course name. Users can add and close tabs. Closing the last tab leaves a new empty course.
* **FR-19: Persistence**
  * Tabs, inputs, and the active tab are saved automatically and restored on load. Invalid saved data is ignored.
* **FR-20: Share Result Image**
  * "Bagikan hasil" (enabled only when there is input) opens a dialog with a PNG result card (course name, NA, letter, predicate, progress bar, and F1-F4 values). The image can be shared through the Web Share API when the browser supports sharing files, copied to the clipboard when supported, or downloaded.
* **FR-21: Settings**
  * Theme selection, and clearing all saved data (two-step confirmation). Clearing resets the workspace to one empty course.

---

## 4. Non-Functional Requirements (Short)

* **Performance:** Instant calculation (<10 ms), client side only.
* **Compatibility:** Modern evergreen browsers (Chrome, Firefox, Edge, Safari). Clipboard image copy and Web Share of files are optional capabilities with fallbacks (download).
* **Usability:** Responsive interface with no horizontal overflow (except inside the grade strip), full dark mode support, visible input labels, and reduced-motion support.
* **Quality:** Unit tests (Vitest) cover grade calculation and grade conversion.
