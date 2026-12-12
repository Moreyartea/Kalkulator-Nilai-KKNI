<script setup lang="ts">
import { computed, ref } from 'vue'
import { ListChecks, Share2 } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useWorkspace } from '@/composables/useWorkspace'
import { GRADES, PASS_THRESHOLD, describeGrade, getGrade, type GradeLetter } from '@/lib/grade'
import BreakdownDialog from './BreakdownDialog.vue'
import GradeStrip from './GradeStrip.vue'
import ShareDialog from './ShareDialog.vue'

defineProps<{ highlighted: boolean }>()

const { calculation: calc } = useWorkspace()
const grade = computed(() => getGrade(calc.value.finalScore))
const percent = computed(() => Math.min(100, Math.max(0, calc.value.finalScore)))
const markers = GRADES.filter((g) => g.min > 0)

const FILL: Record<GradeLetter, string> = {
  A: 'bg-grade-a',
  B: 'bg-grade-b',
  C: 'bg-grade-c',
  E: 'bg-grade-e',
}

const showBreakdown = ref(false)
const showShare = ref(false)

const status = computed(() => {
  if (!calc.value.hasInput) return { text: 'Menunggu input', tone: 'text-muted-foreground' }
  return grade.value.pass
    ? { text: 'Lulus', tone: 'text-success' }
    : { text: 'Tidak lulus', tone: 'text-destructive' }
})
</script>

<template>
  <section aria-labelledby="h-result" class="space-y-4">
    <div
      class="-m-3 space-y-4 rounded-lg p-3 transition-colors duration-500 motion-reduce:transition-none"
      :class="highlighted && 'bg-accent/60'"
    >
      <div class="flex items-center justify-between gap-4">
        <div>
          <h2 id="h-result" class="text-muted-foreground text-[13px] font-medium">
            Nilai akhir (NA)
          </h2>
          <p class="text-[28px] leading-tight font-bold tabular-nums" aria-live="polite">
            {{ calc.finalScore.toFixed(2) }}
          </p>
        </div>
        <span class="text-sm font-semibold" :class="status.tone">{{ status.text }}</span>
      </div>

      <GradeStrip :active="grade.letter" />

      <div class="space-y-2">
        <div
          class="bg-muted relative h-2 rounded-full"
          role="progressbar"
          aria-label="Nilai akhir"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="Math.round(percent)"
        >
          <div
            class="h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none"
            :class="FILL[grade.letter]"
            :style="{ width: `${percent}%` }"
          />
        </div>
        <div class="text-muted-foreground relative h-4 text-xs" aria-hidden="true">
          <span class="absolute left-0">0</span>
          <span
            v-for="marker in markers"
            :key="marker.letter"
            class="absolute -translate-x-1/2"
            :style="{ left: `${marker.min}%` }"
          >
            {{ marker.min }}
          </span>
          <span class="absolute right-0">100</span>
        </div>
        <p class="text-muted-foreground text-xs">
          <template v-if="calc.hasInput">
            Predikat: <strong class="text-foreground">{{ describeGrade(grade) }}</strong
            >.
          </template>
          <template v-else>Isi nilai di bawah untuk melihat hasil.</template>
          Ambang lulus {{ PASS_THRESHOLD.toFixed(2) }} (C). NA dihitung dari komponen yang terisi.
        </p>
      </div>

      <div>
        <Button variant="outline" size="sm" @click="showBreakdown = true" class="w-full sm:w-fit">
          <ListChecks />Lihat rincian &amp; rumus
        </Button>
      </div>
    </div>

    <div class="sm:flex sm:justify-end mt-2 sm:mt-0">
      <Button :disabled="!calc.hasInput" @click="showShare = true" class="w-full sm:w-fit"
        ><Share2 />Bagikan hasil</Button
      >
    </div>

    <BreakdownDialog v-model:open="showBreakdown" />
    <ShareDialog v-model:open="showShare" />
  </section>
</template>
