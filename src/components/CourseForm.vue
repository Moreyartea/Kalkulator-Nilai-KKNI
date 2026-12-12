<script setup lang="ts">
import { Calculator, Eraser, Plus, Sparkles, X } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useWorkspace } from '@/composables/useWorkspace'
import ScoreField from './ScoreField.vue'

const emit = defineEmits<{ calculate: [] }>()

const { activeCourse: course, addTr, removeTr, fillDemo, resetScores } = useWorkspace()

const mainFields = [
  { key: 'attendance', label: 'Kehadiran (F1)' },
  { key: 'midterm', label: 'UTS (F2)' },
  { key: 'final', label: 'UAS (F3)' },
] as const

const specialFields = [
  { key: 'cbr', label: 'CBR (Critical Book Review)' },
  { key: 'cjr', label: 'CJR (Critical Journal Review)' },
  { key: 'pkseid', label: 'PKSEID (Rekayasa Ide)' },
  { key: 'mr', label: 'MR (Mini Riset)' },
  { key: 'pr', label: 'PR (Project)' },
] as const

const GRID = 'grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-x-3 gap-y-4'

function onDemo() {
  fillDemo()
  toast.success('Contoh nilai simulasi berhasil dimuat')
}

function onReset() {
  resetScores()
  toast.success('Semua kolom nilai telah dikosongkan')
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="emit('calculate')">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="w-full max-w-xs space-y-1.5">
        <Label for="course-name" class="text-[13px]">Nama mata kuliah</Label>
        <Input id="course-name" v-model="course.name" maxlength="60" />
      </div>
      <div class="flex gap-2">
        <Button type="button" variant="outline" size="sm" @click="onDemo">
          <Sparkles />Isi contoh
        </Button>
        <Button type="button" variant="outline" size="sm" @click="onReset">
          <Eraser />Kosongkan
        </Button>
      </div>
    </div>

    <section class="space-y-3" aria-labelledby="h-main">
      <h2 id="h-main" class="flex items-center gap-2 text-xl leading-tight font-semibold">
        <span class="bg-section-main h-5 w-1 rounded-full" aria-hidden="true" />Nilai utama
      </h2>
      <div :class="GRID">
        <ScoreField
          v-for="field in mainFields"
          :key="field.key"
          v-model="course.scores[field.key]"
          :label="field.label"
        />
      </div>
    </section>

    <section class="space-y-3" aria-labelledby="h-tr">
      <div class="flex items-center justify-between gap-2">
        <h2 id="h-tr" class="flex items-center gap-2 text-xl leading-tight font-semibold">
          <span class="bg-section-tr h-5 w-1 rounded-full" aria-hidden="true" />
          Tugas rutin (TR)
          <span class="text-muted-foreground text-sm font-normal"
            >· {{ course.tr.length }} kolom</span
          >
        </h2>
        <Button type="button" variant="outline" size="sm" @click="addTr"><Plus />Tambah TR</Button>
      </div>
      <div :class="GRID">
        <div v-for="(_, index) in course.tr" :key="index" class="relative">
          <ScoreField
            v-model="course.tr[index]!"
            :label="`Tugas Rutin ${index + 1} (TR${index + 1})`"
          />
          <button
            v-if="course.tr.length > 1"
            type="button"
            class="text-muted-foreground hover:text-destructive absolute top-0 right-0 grid size-5 place-items-center rounded-sm"
            :aria-label="`Hapus TR${index + 1}`"
            @click="removeTr(index)"
          >
            <X class="size-3.5" />
          </button>
        </div>
      </div>
    </section>

    <section class="space-y-3" aria-labelledby="h-f4">
      <h2 id="h-f4" class="flex items-center gap-2 text-xl leading-tight font-semibold">
        <span class="bg-section-f4 h-5 w-1 rounded-full" aria-hidden="true" />Tugas khusus (F4)
      </h2>
      <div :class="GRID">
        <ScoreField
          v-for="field in specialFields"
          :key="field.key"
          v-model="course.scores[field.key]"
          :label="field.label"
        />
      </div>
      <p class="text-muted-foreground text-xs">
        Kolom yang dikosongkan tidak dihitung; bobot komponen terisi disesuaikan otomatis.
      </p>
    </section>

    <Button type="submit"><Calculator />Hitung &amp; lihat hasil</Button>
  </form>
</template>
