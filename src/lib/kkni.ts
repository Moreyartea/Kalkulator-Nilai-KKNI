export type ScoreKey = 'attendance' | 'midterm' | 'final' | 'cbr' | 'cjr' | 'pkseid' | 'mr' | 'pr'

export interface ScoreInput {
  attendance: number | null
  midterm: number | null
  final: number | null
  tr: (number | null)[]
  cbr: number | null
  cjr: number | null
  pkseid: number | null
  mr: number | null
  pr: number | null
}

export interface WeightedItem {
  key: string
  label: string
  weight: number
  value: number | null
  contribution: number
}

export interface Calculation {
  finalScore: number
  hasInput: boolean
  main: WeightedItem[]
  f4Items: WeightedItem[]
  f4: number | null
  trAverage: number | null
  filledTrCount: number
}

type ItemDef = Pick<WeightedItem, 'key' | 'label' | 'weight'>

export const MAIN_DEFS: readonly ItemDef[] = [
  { key: 'attendance', label: 'F1: Kehadiran', weight: 0.05 },
  { key: 'midterm', label: 'F2: UTS', weight: 0.2 },
  { key: 'final', label: 'F3: UAS', weight: 0.25 },
  { key: 'f4', label: 'F4: 6 Tugas KKNI', weight: 0.5 },
]

export const F4_DEFS: readonly ItemDef[] = [
  { key: 'tr', label: 'Rata-rata TR', weight: 0.05 },
  { key: 'cbr', label: 'CBR', weight: 0.05 },
  { key: 'cjr', label: 'CJR', weight: 0.1 },
  { key: 'pkseid', label: 'Rekayasa Ide (PKSEID)', weight: 0.1 },
  { key: 'mr', label: 'Mini Riset (MR)', weight: 0.3 },
  { key: 'pr', label: 'Project (PR)', weight: 0.4 },
]

export const MIN_SCORE = 0
export const MAX_SCORE = 100

export function clampScore(value: number): number {
  return Math.min(MAX_SCORE, Math.max(MIN_SCORE, value))
}

/** Parses a raw field value; blank or non-numeric input is inactive (null). */
export function parseScore(raw: string): number | null {
  if (raw.trim() === '') return null
  const parsed = parseFloat(raw)
  return Number.isNaN(parsed) ? null : clampScore(parsed)
}

/** Weights only the active (non-null) items, renormalising by their weight sum. */
function weigh(
  defs: readonly ItemDef[],
  values: Record<string, number | null>,
): { items: WeightedItem[]; total: number | null } {
  const activeWeight = defs.reduce(
    (sum, def) => sum + (values[def.key] != null ? def.weight : 0),
    0,
  )
  const items = defs.map((def) => {
    const value = values[def.key] ?? null
    const contribution =
      value !== null && activeWeight > 0 ? (value * def.weight) / activeWeight : 0
    return { ...def, value, contribution }
  })
  const total = activeWeight > 0 ? items.reduce((sum, item) => sum + item.contribution, 0) : null
  return { items, total }
}

export function calculate(input: ScoreInput): Calculation {
  const filledTr = input.tr.filter((v): v is number => v !== null)
  const trAverage =
    filledTr.length > 0 ? filledTr.reduce((a, b) => a + b, 0) / filledTr.length : null

  const f4 = weigh(F4_DEFS, {
    tr: trAverage,
    cbr: input.cbr,
    cjr: input.cjr,
    pkseid: input.pkseid,
    mr: input.mr,
    pr: input.pr,
  })
  const main = weigh(MAIN_DEFS, {
    attendance: input.attendance,
    midterm: input.midterm,
    final: input.final,
    f4: f4.total,
  })

  return {
    finalScore: main.total ?? 0,
    hasInput: main.total !== null,
    main: main.items,
    f4Items: f4.items,
    f4: f4.total,
    trAverage,
    filledTrCount: filledTr.length,
  }
}
