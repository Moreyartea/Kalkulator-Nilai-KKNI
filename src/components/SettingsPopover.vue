<script setup lang="ts">
import { ref } from 'vue'
import { Moon, Settings, Sun, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useTheme, type Theme } from '@/composables/useTheme'
import { useWorkspace } from '@/composables/useWorkspace'

const { theme, setTheme } = useTheme()
const { clearSavedData } = useWorkspace()
const confirmingClear = ref(false)

const themes: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Terang', icon: Sun },
  { value: 'dark', label: 'Gelap', icon: Moon },
]

function clearData() {
  if (!confirmingClear.value) {
    confirmingClear.value = true
    return
  }
  clearSavedData()
  confirmingClear.value = false
  toast.success('Data tersimpan telah dihapus')
}
</script>

<template>
  <Popover @update:open="confirmingClear = false">
    <PopoverTrigger as-child>
      <Button variant="ghost" size="icon" aria-label="Pengaturan"><Settings /></Button>
    </PopoverTrigger>
    <PopoverContent align="end" class="w-64 space-y-4">
      <div class="space-y-2">
        <p class="text-[13px] font-medium">Tema</p>
        <div class="grid grid-cols-2 gap-2">
          <Button
            v-for="item in themes"
            :key="item.value"
            size="sm"
            :variant="theme === item.value ? 'default' : 'outline'"
            :aria-pressed="theme === item.value"
            @click="setTheme(item.value)"
          >
            <component :is="item.icon" />{{ item.label }}
          </Button>
        </div>
      </div>
      <div class="space-y-2">
        <p class="text-[13px] font-medium">Data tersimpan</p>
        <Button
          size="sm"
          class="w-full"
          :variant="confirmingClear ? 'destructive' : 'outline'"
          @click="clearData"
        >
          <Trash2 />{{ confirmingClear ? 'Klik lagi untuk menghapus' : 'Hapus data tersimpan' }}
        </Button>
      </div>
    </PopoverContent>
  </Popover>
</template>
