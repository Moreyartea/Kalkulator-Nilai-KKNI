# Functional Requirements Specification (FRS) - KKNI Score Calculator

## 1. Introduction
This document defines the Functional Requirements Specification (*FRS*) for the **KKNI Score Calculator** web application. This application is designed to calculate students' final grades based on the Indonesian National Qualifications Framework (KKNI) Curriculum standards, accommodating various assessment components such as Attendance, Mid-Term Exams (UTS), Final Exams (UAS), Routine Assignments, CBR (Creative Review), CJR (Research Project), Idea Engineering, Mini-Research, and Projects.

---

## 2. System Scope
The system runs entirely on the client-side (browser) using HTML5, Tailwind CSS, and Vanilla JavaScript. It does not require a backend server for data storage or processing (except local storage via `localStorage`).

---

## 3. Functional Requirements

### 3.1. Assessment Input & Component Management
* **FR-01: Primary Grade Input**
* The system must provide numeric input fields for the **Attendance (F1)**, **Mid-Term Exam (F2)**, and **Final Exam (F3)** components with a valid value range between `0` and `100`.
* **FR-02: Dynamic Routine Assignment (TR) Column Management**
* Users can add new Routine Assignment input columns using the add button (`addTrColumn()`).
* Users can remove specific Routine Assignment input columns (`removeTrColumn()`).
* The system dynamically re-renders Routine Assignment inputs in the interface (`renderTrInputs()`).
* FR-03: Special Assignment Input (F4)
* The system provides separate inputs for the following assignment components:
* CBR (Critical Book Review)
* CJR (Critical Journal Review)
* PKSEID (Idea Engineering)
* MR (Mini Research)
* PR (Project)
* Each input is validated with values   between 0 and 100 and handled as nullable (blank values   are counted as inactive or ignored in the active weighting divisor).

---

### 3.2. Grade Calculation Engine
*   FR-04: Routine Assignment Average Calculation**
* The system calculates the average of all completed Routine Assignment values   (`trValues`). If no completed routine assignments are completed, the average value is set to 0 or ignored according to the active weighting rules.
* **FR-05: Automatic Determination of Weights & Active Components**
* The system calculates the final grade (`finalNA`) by accumulating the completed components based on the standard KKNI weights:
* `mainItems` (Attendance, Mid-Term Exam, Final Exam, Average TR).
* `f4Items` (CBR, CJR, PKSEID, MR, PR).
* If a specific component is empty (*null/undefined*), the system automatically adjusts the weighting from the total weight of the active components (*active weight sum*).
* **FR-06: Input Range Validation**
* Each time a value is input or changed (`validateAndCalculate` / `calculateAll`), the system ensures that the value is within the range of `0` to `100`. Values   outside the range can be capped or normalized.

---

### 3.3. Grade & Grade Conversion
* **FR-07: Grade Letter Conversion**
* The system converts the final numeric grade (`finalNA`) into a standard Grade Letter (e.g., `A`, `B`, `C`, `D`, `E`) based on the institutional grade range/KKNI.
* **FR-08: Determining Graduation Grade**
* The system determines the graduation status (*Pass/Fail*) and descriptive grade (*Commendation, Very Satisfactory, Satisfactory, Sufficient, Poor*) based on the final grade.

---

### 3.4. Visual Interface & Calculation Results
* **FR-09: Result Card Update**
* The system updates the final score display in *real-time* in the score text elements, grade letter labels, grade descriptions, and status badges.

* FR-10: Graphical Indicator (Gauge Ring & Progress Bar)
* The system re-renders the SVG gauge ring animation (stroke-dashoffset) and progress bar proportionally based on the final value.

---

### 3.5. Utilities & User Features
* FR-11: Breakdown Table Toggle (BreakdownTable)
* Users can open and close the calculation component details table (toggleBreakdownTable()) to examine the detailed contribution of each value.
* FR-12: Auto-Scroll / Manual Calculate Trigger**
* The manual calculate button triggers an automatic smooth scroll to the results card with a visual highlight effect (triggerManualCalculate()).
* FR-13: Fill Simulation Data (Demo Data)
* The system provides a fillDemoData() function to populate the form with sample data for easy quick user testing.
* FR-14: Reset Form
* The `resetForm()` function clears all value input fields and returns the results display to its initial state.
* FR-15: Copy Summary
* Users can copy the summary text of the calculation results, component details, final grades, grade letters, and predicates to the device clipboard (`copySummary()`).
* FR-16: Toast Notifications
* The system displays a temporary notification message (*toast*) when certain actions are successful (e.g., copying the summary successfully).
* FR-17: Managementen Theme (Dark / Light Mode)**
* The system detects system preferences (`prefers-color-scheme`) and stores user preferences in `localStorage`, and provides theme toggle buttons (`initTheme`, `setTheme`, `toggleTheme`).

---

## 4. Non-Functional Requirements (Short)
* **Performance:** Instant calculation processing (<10ms) because it runs on the client side (JavaScript).
* **Compatibility:** Compatible with all modern web browsers (Chrome, Firefox, Edge, Safari).
* **Usability:** Responsive interface using Tailwind CSS with full dark mode support.
