<script setup lang="ts">
import { Copy } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useWorkspace } from '@/composables/useWorkspace'
import { buildSummary } from '@/lib/course'

const open = defineModel<boolean>('open', { required: true })
const { activeCourse, calculation: calc } = useWorkspace()

const pct = (weight: number) => `${Math.round(weight * 100)}%`
const fixed = (value: number | null) => (value ?? 0).toFixed(2)

async function copySummary() {
  try {
    await navigator.clipboard.writeText(buildSummary(activeCourse.value, calc.value))
    toast.success('Rincian perhitungan disalin ke clipboard')
  } catch {
    toast.warning('Gagal menyalin teks')
  }
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
      <DialogHeader>
        <DialogTitle>Rincian perhitungan</DialogTitle>
        <DialogDescription>
          NA = 0,05(F1) + 0,20(F2) + 0,25(F3) + 0,50(F4). Komponen kosong tidak dihitung dan bobot
          sisanya dinormalisasi ulang.
        </DialogDescription>
      </DialogHeader>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="text-muted-foreground border-b text-xs">
            <tr>
              <th class="py-2 pr-3 font-medium">Komponen</th>
              <th class="px-3 py-2 text-right font-medium">Nilai</th>
              <th class="px-3 py-2 text-right font-medium">Bobot</th>
              <th class="py-2 pl-3 text-right font-medium">Poin</th>
            </tr>
          </thead>
          <tbody class="tabular-nums">
            <template v-for="item in calc.main" :key="item.key">
              <tr class="border-b">
                <td class="py-2 pr-3 font-medium">{{ item.label }}</td>
                <td class="px-3 py-2 text-right">{{ fixed(item.value) }}</td>
                <td class="px-3 py-2 text-right">{{ pct(item.weight) }}</td>
                <td class="py-2 pl-3 text-right">+{{ fixed(item.contribution) }}</td>
              </tr>
              <template v-if="item.key === 'f4'">
                <tr
                  v-for="sub in calc.f4Items"
                  :key="sub.key"
                  class="text-muted-foreground border-b border-dashed"
                >
                  <td class="py-1.5 pr-3 pl-4">
                    {{
                      sub.key === 'tr' ? `Rata-rata TR (${calc.filledTrCount} tugas)` : sub.label
                    }}
                  </td>
                  <td class="px-3 py-1.5 text-right">{{ fixed(sub.value) }}</td>
                  <td class="px-3 py-1.5 text-right">{{ pct(sub.weight) }} F4</td>
                  <td class="py-1.5 pl-3 text-right">+{{ fixed(sub.contribution) }}</td>
                </tr>
              </template>
            </template>
          </tbody>
          <tfoot>
            <tr class="font-semibold">
              <td class="py-2 pr-3">Total Nilai Akhir (NA)</td>
              <td />
              <td class="px-3 py-2 text-right">100%</td>
              <td class="py-2 pl-3 text-right">{{ calc.finalScore.toFixed(2) }}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p class="text-muted-foreground text-xs">
        Poin sub-komponen F4 berada pada skala F4 (jumlahnya sama dengan nilai F4).
      </p>

      <div class="flex justify-end">
        <Button variant="outline" size="sm" @click="copySummary"><Copy />Salin rincian</Button>
      </div>
    </DialogContent>
  </Dialog>
</template>
