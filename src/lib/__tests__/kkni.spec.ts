import { describe, expect, it } from 'vitest'
import { calculate, parseScore, type ScoreInput } from '../kkni'
import { describeGrade, getGrade } from '../grade'

const empty: ScoreInput = {
  attendance: null,
  midterm: null,
  final: null,
  tr: [],
  cbr: null,
  cjr: null,
  pkseid: null,
  mr: null,
  pr: null,
}

describe('parseScore', () => {
  it('treats blank and non-numeric input as inactive', () => {
    expect(parseScore('')).toBeNull()
    expect(parseScore('  ')).toBeNull()
    expect(parseScore('abc')).toBeNull()
  })
  it('keeps zero as an active value and clamps to 0..100', () => {
    expect(parseScore('0')).toBe(0)
    expect(parseScore('-5')).toBe(0)
    expect(parseScore('150')).toBe(100)
    expect(parseScore('87.5')).toBe(87.5)
  })
})

describe('calculate', () => {
  it('returns no input state when everything is empty', () => {
    const result = calculate(empty)
    expect(result.hasInput).toBe(false)
    expect(result.finalScore).toBe(0)
  })

  it('matches the legacy demo data result', () => {
    const result = calculate({
      attendance: 100,
      midterm: 88,
      final: 92,
      tr: [90, 88, 95],
      cbr: 86,
      cjr: 90,
      pkseid: 88,
      mr: 92,
      pr: 94,
    })
    expect(result.trAverage).toBe(91)
    expect(result.f4).toBeCloseTo(91.85, 5)
    expect(result.finalScore).toBeCloseTo(91.525, 5)
  })

  it('renormalises when only one main component is entered', () => {
    expect(calculate({ ...empty, attendance: 80 }).finalScore).toBeCloseTo(80)
  })

  it('renormalises F4 over active sub-items', () => {
    const result = calculate({ ...empty, pr: 94 })
    expect(result.f4).toBeCloseTo(94)
    expect(result.finalScore).toBeCloseTo(94)
  })

  it('averages only filled TR columns and counts zero as filled', () => {
    const result = calculate({ ...empty, tr: [80, null, 0] })
    expect(result.filledTrCount).toBe(2)
    expect(result.trAverage).toBe(40)
  })
})

describe('getGrade', () => {
  it('uses the legacy thresholds on the unrounded score', () => {
    expect(getGrade(85).letter).toBe('A')
    expect(getGrade(84.996).letter).toBe('B')
    expect(getGrade(75).letter).toBe('B')
    expect(getGrade(65).letter).toBe('C')
    expect(getGrade(64.999).letter).toBe('E')
    expect(getGrade(0).letter).toBe('E')
  })
  it('describes pass and fail grades', () => {
    expect(describeGrade(getGrade(90))).toBe('Sangat Baik (Lulus)')
    expect(describeGrade(getGrade(10))).toBe('Kurang / Tidak Lulus')
  })
})
