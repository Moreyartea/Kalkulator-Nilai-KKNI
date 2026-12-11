<script setup lang="ts">
import { computed, ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { GRADES, type GradeLetter } from '@/lib/grade'

const props = defineProps<{ active: GradeLetter }>()

const ITEM_WIDTH = 64
const strip = ref<HTMLElement | null>(null)
const { width } = useElementSize(strip)

const activeIndex = computed(() => GRADES.findIndex((g) => g.letter === props.active))
const offset = computed(() => width.value / 2 - (activeIndex.value + 0.5) * ITEM_WIDTH)

const ACTIVE_STYLE: Record<GradeLetter, string> = {
  A: 'bg-primary text-primary-foreground',
  B: 'bg-primary/75 text-primary-foreground',
  C: 'bg-primary/50 text-foreground',
  E: 'bg-destructive/15 text-destructive',
}

function opacityFor(index: number): number {
  const distance = Math.abs(index - activeIndex.value)
  if (distance === 0) return 1
  const rank = (GRADES.length - 1 - index) / (GRADES.length - 1)
  return Math.max(0.12, (1 - 0.3 * distance) * (0.55 + 0.45 * (1 - rank)))
}
</script>

<template>
  <div
    ref="strip"
    class="relative h-14 overflow-hidden"
    role="img"
    :aria-label="`Nilai huruf ${active}`"
  >
    <ul
      class="flex h-full items-center transition-transform duration-500 ease-out motion-reduce:transition-none"
      :style="{ transform: `translateX(${offset}px)` }"
    >
      <li
        v-for="(grade, index) in GRADES"
        :key="grade.letter"
        class="flex shrink-0 items-center justify-center transition-opacity duration-500 motion-reduce:transition-none"
        :style="{ width: `${ITEM_WIDTH}px`, opacity: opacityFor(index) }"
      >
        <span
          class="grid size-11 place-items-center rounded-md text-lg transition-colors duration-500 motion-reduce:transition-none"
          :class="
            grade.letter === active ? [ACTIVE_STYLE[grade.letter], 'font-bold'] : 'font-medium'
          "
        >
          {{ grade.letter }}
        </span>
      </li>
    </ul>
  </div>
</template>
