import {
  BRAND_ARCS,
  BRAND_CIRCLE,
  BRAND_GLYPH,
  BRAND_GLYPH_COLOR,
  BRAND_STROKE_WIDTH,
} from './brandIcon'
import { describeGrade, getGrade } from './grade'
import type { Calculation } from './kkni'

const SIZE = 1080
function token(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

const FONT = 'Poppins, system-ui, sans-serif'

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function text(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  font: string,
  color: string,
  align: CanvasTextAlign = 'left',
) {
  ctx.font = `${font} ${FONT}`
  ctx.fillStyle = color
  ctx.textAlign = align
  ctx.fillText(value, x, y)
}

/** Draws the shareable result card as a PNG. */
export async function renderShareCard(courseName: string, calc: Calculation): Promise<Blob> {
  await Promise.all(
    ['400 28px', '500 28px', '600 28px', '700 28px'].map((f) =>
      document.fonts.load(`${f} Poppins`),
    ),
  )

  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas tidak didukung')

  const grade = getGrade(calc.finalScore)
  const key = grade.letter.toLowerCase()
  const INK = token('--foreground')
  const MUTED = token('--muted-foreground')
  const BORDER = token('--border')
  const BRAND = token('--primary')
  const GRADE = token(`--grade-${key}`)
  const GRADE_INK = token(`--grade-${key}-fg`)

  ctx.fillStyle = token('--background')
  ctx.fillRect(0, 0, SIZE, SIZE)

  // Brand
  ctx.save()
  ctx.translate(76, 70)
  ctx.scale(1.4, 1.4)
  ctx.fillStyle = BRAND
  ctx.beginPath()
  ctx.arc(BRAND_CIRCLE.cx, BRAND_CIRCLE.cy, BRAND_CIRCLE.r, 0, Math.PI * 2)
  ctx.fill()
  ctx.lineWidth = BRAND_STROKE_WIDTH
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = INK
  ctx.stroke(new Path2D(BRAND_ARCS))
  ctx.strokeStyle = BRAND_GLYPH_COLOR
  ctx.stroke(new Path2D(BRAND_GLYPH))
  ctx.restore()
  text(ctx, 'Nilaiku-KKNI', 160, 122, '600 30px', INK)

  // Course
  text(ctx, courseName || 'Mata Kuliah', 80, 230, '600 44px', INK)
  text(ctx, 'Nilai Akhir Mahasiswa', 80, 275, '400 26px', MUTED)

  // Score + grade
  text(ctx, calc.finalScore.toFixed(2), 80, 450, '700 150px', INK)
  ctx.fillStyle = GRADE
  roundRect(ctx, 760, 320, 240, 180, 28)
  ctx.fill()
  text(ctx, grade.letter, 880, 450, '700 120px', GRADE_INK, 'center')
  text(ctx, describeGrade(grade), 80, 520, '500 28px', MUTED)

  // Progress
  const barY = 570
  ctx.fillStyle = BORDER
  roundRect(ctx, 80, barY, 920, 16, 8)
  ctx.fill()
  ctx.fillStyle = GRADE
  roundRect(ctx, 80, barY, Math.max(16, (920 * Math.min(100, calc.finalScore)) / 100), 16, 8)
  ctx.fill()

  // Breakdown
  ctx.strokeStyle = BORDER
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(80, 650)
  ctx.lineTo(1000, 650)
  ctx.stroke()

  calc.main.forEach((item, i) => {
    const y = 720 + i * 62
    text(ctx, item.label, 80, y, '500 28px', INK)
    text(ctx, `${Math.round(item.weight * 100)}%`, 640, y, '400 26px', MUTED, 'right')
    text(ctx, (item.value ?? 0).toFixed(2), 1000, y, '600 28px', INK, 'right')
  })

  text(ctx, 'Dihitung dengan Nilaiku-KKNI', 80, 990, '400 22px', MUTED)

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Gagal membuat gambar'))),
      'image/png',
    ),
  )
}
