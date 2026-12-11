import { describeGrade, getGrade } from './grade'
import { calculate, parseScore, type Calculation, type ScoreInput, type ScoreKey } from './kkni'

export interface Course {
  id: string
  name: string
  scores: Record<ScoreKey, string>
  tr: string[]
}

export const DEFAULT_TR_COUNT = 6

export const DEMO_SCORES: Record<ScoreKey, string> = {
  attendance: '100',
  midterm: '88',
  final: '92',
  cbr: '86',
  cjr: '90',
  pkseid: '88',
  mr: '92',
  pr: '94',
}

export const DEMO_TR = ['90', '88', '95']

export function emptyScores(): Record<ScoreKey, string> {
  return { attendance: '', midterm: '', final: '', cbr: '', cjr: '', pkseid: '', mr: '', pr: '' }
}

export function createCourse(name: string): Course {
  return {
    id: crypto.randomUUID(),
    name,
    scores: emptyScores(),
    tr: Array.from({ length: DEFAULT_TR_COUNT }, () => ''),
  }
}

export function toScoreInput(course: Course): ScoreInput {
  const s = course.scores
  return {
    attendance: parseScore(s.attendance),
    midterm: parseScore(s.midterm),
    final: parseScore(s.final),
    tr: course.tr.map(parseScore),
    cbr: parseScore(s.cbr),
    cjr: parseScore(s.cjr),
    pkseid: parseScore(s.pkseid),
    mr: parseScore(s.mr),
    pr: parseScore(s.pr),
  }
}

export function calculateCourse(course: Course): Calculation {
  return calculate(toScoreInput(course))
}

const dash = (raw: string) => (raw.trim() === '' ? '-' : raw)
const fixed = (value: number | null) => (value ?? 0).toFixed(2)

/** Plain-text summary, following the legacy copySummary() template. */
export function buildSummary(course: Course, calc: Calculation): string {
  const s = course.scores
  const grade = getGrade(calc.finalScore)
  const trDetail = course.tr.map((v, i) => `TR${i + 1}: ${dash(v)}`).join(', ')
  return [
    '==============================================',
    'HASIL PERHITUNGAN NILAI AKHIR MAHASISWA (KKNI)',
    '==============================================',
    `Mata Kuliah: ${course.name}`,
    'Rumus: NA = 0.05(F1) + 0.20(F2) + 0.25(F3) + 0.50(F4)',
    '',
    `• F1 (Kehadiran - 5%)     : ${dash(s.attendance)}`,
    `• F2 (UTS - 20%)           : ${dash(s.midterm)}`,
    `• F3 (UAS - 25%)           : ${dash(s.final)}`,
    `• F4 (6 Tugas KKNI - 50%) : ${fixed(calc.f4)}`,
    `  ├─ Rata-rata TR (5%)     : ${fixed(calc.trAverage)} (${trDetail})`,
    `  ├─ CBR (5%)              : ${dash(s.cbr)}`,
    `  ├─ CJR (10%)             : ${dash(s.cjr)}`,
    `  ├─ Rekayasa Ide (10%)    : ${dash(s.pkseid)}`,
    `  ├─ Mini Riset (30%)      : ${dash(s.mr)}`,
    `  └─ Project (40%)         : ${dash(s.pr)}`,
    '',
    '----------------------------------------------',
    `• NILAI AKHIR (NA)         : ${calc.finalScore.toFixed(2)}`,
    `• NILAI HURUF              : ${grade.letter} (${describeGrade(grade)})`,
    '==============================================',
  ].join('\n')
}
