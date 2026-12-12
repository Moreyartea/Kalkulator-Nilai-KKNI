<script setup lang="ts">
import { BRAND_CIRCLE, BRAND_STROKES, BRAND_STROKE_WIDTH } from '@/lib/brandIcon'
</script>

<template>
  <svg viewBox="0 0 50 50" aria-hidden="true">
    <circle v-bind="BRAND_CIRCLE" class="fill-primary" />
    <g
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      :stroke-width="BRAND_STROKE_WIDTH"
    >
      <path v-for="d in BRAND_STROKES" :key="d" :d="d" />
    </g>
  </svg>
</template>
