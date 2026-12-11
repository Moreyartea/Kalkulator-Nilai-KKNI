<script setup lang="ts">
import { useId } from 'vue'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MAX_SCORE, MIN_SCORE } from '@/lib/kkni'

defineProps<{ label: string }>()
const model = defineModel<string>({ required: true })
const id = useId()

function onInput(value: string | number) {
  const text = String(value)
  const parsed = parseFloat(text)
  if (text === '' || Number.isNaN(parsed)) model.value = text
  else if (parsed < MIN_SCORE) model.value = String(MIN_SCORE)
  else if (parsed > MAX_SCORE) model.value = String(MAX_SCORE)
  else model.value = text
}
</script>

<template>
  <div class="space-y-1.5">
    <Label :for="id" class="text-[13px]">{{ label }}</Label>
    <Input
      :id="id"
      :model-value="model"
      type="number"
      inputmode="decimal"
      step="any"
      :min="MIN_SCORE"
      :max="MAX_SCORE"
      @update:model-value="onInput"
    />
  </div>
</template>
