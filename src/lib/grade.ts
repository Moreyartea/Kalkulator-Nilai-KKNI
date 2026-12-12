export type GradeLetter = 'A' | 'B' | 'C' | 'E'

export interface GradeInfo {
  letter: GradeLetter
  min: number
  range: string
  label: string
  pass: boolean
}

export const PASS_THRESHOLD = 65

export const GRADES: readonly GradeInfo[] = [
  { letter: 'A', min: 85, range: '85–100', label: 'Sangat Baik', pass: true },
  { letter: 'B', min: 75, range: '75–84', label: 'Baik', pass: true },
  { letter: 'C', min: 65, range: '65–74', label: 'Cukup', pass: true },
  { letter: 'E', min: 0, range: '0–64', label: 'Kurang', pass: false },
]

const LOWEST_GRADE = GRADES[GRADES.length - 1] as GradeInfo

/** Converts an unrounded final score into its grade, as the legacy calculator does. */
export function getGrade(score: number): GradeInfo {
  return GRADES.find((grade) => score >= grade.min) ?? LOWEST_GRADE
}

export function describeGrade(grade: GradeInfo): string {
  return grade.pass ? `${grade.label} (Lulus)` : `${grade.label} / Tidak Lulus`
}
