<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Copy, Download, Share2 } from '@lucide/vue'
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
import { renderShareCard } from '@/lib/shareCard'

const open = defineModel<boolean>('open', { required: true })
const { activeCourse, calculation } = useWorkspace()

const blob = ref<Blob | null>(null)
const imageUrl = ref('')
const failed = ref(false)

const fileName = computed(() =>
  `nilaiku-kkni-${activeCourse.value.name.trim() || 'hasil'}.png`
    .toLowerCase()
    .replace(/\s+/g, '-'),
)
const file = computed(() =>
  blob.value ? new File([blob.value], fileName.value, { type: 'image/png' }) : null,
)
const canShare = computed(() => !!file.value && !!navigator.canShare?.({ files: [file.value] }))
const canCopy = typeof ClipboardItem !== 'undefined' && !!navigator.clipboard?.write

function revoke() {
  if (imageUrl.value) URL.revokeObjectURL(imageUrl.value)
  imageUrl.value = ''
}

watch(open, async (isOpen) => {
  if (!isOpen) return
  blob.value = null
  failed.value = false
  revoke()
  try {
    const result = await renderShareCard(activeCourse.value.name, calculation.value)
    blob.value = result
    imageUrl.value = URL.createObjectURL(result)
  } catch {
    failed.value = true
  }
})

onBeforeUnmount(revoke)

async function share() {
  if (!file.value) return
  try {
    await navigator.share({ files: [file.value], title: 'Nilai Akhir KKNI' })
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError')) {
      toast.warning('Gagal membagikan gambar')
    }
  }
}

async function copyImage() {
  if (!blob.value) return
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob.value })])
    toast.success('Gambar disalin ke clipboard')
  } catch {
    toast.warning('Gagal menyalin gambar')
  }
}

function download() {
  if (!imageUrl.value) return
  const link = document.createElement('a')
  link.href = imageUrl.value
  link.download = fileName.value
  link.click()
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="max-h-[90dvh] overflow-y-auto sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Bagikan hasil</DialogTitle>
        <DialogDescription>Kartu hasil dalam bentuk gambar PNG.</DialogDescription>
      </DialogHeader>

      <img
        v-if="imageUrl"
        :src="imageUrl"
        alt="Kartu hasil nilai akhir"
        class="w-full rounded-lg border"
      />
      <div
        v-else
        class="bg-muted text-muted-foreground grid aspect-square place-items-center rounded-lg text-sm"
      >
        {{ failed ? 'Gagal membuat gambar' : 'Membuat gambar…' }}
      </div>

      <div class="flex flex-wrap justify-end gap-2">
        <Button v-if="canShare" @click="share"><Share2 />Bagikan</Button>
        <Button v-if="canCopy" variant="outline" :disabled="!blob" @click="copyImage">
          <Copy />Salin
        </Button>
        <Button :variant="canShare ? 'outline' : 'default'" :disabled="!blob" @click="download">
          <Download />Unduh
        </Button>
      </div>
    </DialogContent>
  </Dialog>
</template>
