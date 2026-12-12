<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AppNavbar from '@/components/AppNavbar.vue'
import CourseForm from '@/components/CourseForm.vue'
import ResultSummary from '@/components/ResultSummary.vue'
import WorkspaceTabs from '@/components/WorkspaceTabs.vue'
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css'

const resultEl = ref<HTMLElement | null>(null)
const highlighted = ref(false)
let highlightTimer: number | undefined

async function showResult() {
  await nextTick()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resultEl.value?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  highlighted.value = true
  window.clearTimeout(highlightTimer)
  highlightTimer = window.setTimeout(() => (highlighted.value = false), 1400)
}
</script>

<template>
  <div class="from-hero to-background bg-linear-to-b">
    <AppNavbar />
    <div class="mx-auto max-w-4xl space-y-2 px-4 pt-8 pb-12">
      <h1 class="text-[28px] leading-tight font-bold">Kalkulator Nilai Akhir Mahasiswa</h1>
      <p class="text-muted-foreground max-w-xl">
        Hitung nilai akhir, nilai huruf, dan status kelulusan mata kuliah sesuai bobot kurikulum
        KKNI.
      </p>
    </div>
  </div>
  <main class="mx-auto -mt-6 max-w-4xl space-y-8 px-4 pb-8">
    <div>
      <WorkspaceTabs />
      <div class="bg-card space-y-8 rounded-xl rounded-tl-none border p-5 sm:p-6">
        <div ref="resultEl" class="scroll-mt-4">
          <ResultSummary :highlighted="highlighted" />
        </div>
        <CourseForm @calculate="showResult" />
      </div>
    </div>
  </main>
  <Toaster position="top-center" rich-colors />
</template>
