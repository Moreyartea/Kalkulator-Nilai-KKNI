<script setup lang="ts">
import {
  BRAND_ARCS,
  BRAND_CIRCLE,
  BRAND_GLYPH,
  BRAND_GLYPH_COLOR,
  BRAND_STROKE_WIDTH,
} from '@/lib/brandIcon'
</script>

<template>
  <svg viewBox="0 0 50 50" aria-hidden="true">
    <circle v-bind="BRAND_CIRCLE" class="fill-primary" />
    <g
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
      :stroke-width="BRAND_STROKE_WIDTH"
    >
      <path :d="BRAND_ARCS" stroke="currentColor" />
      <path :d="BRAND_GLYPH" :stroke="BRAND_GLYPH_COLOR" />
    </g>
  </svg>
</template>
