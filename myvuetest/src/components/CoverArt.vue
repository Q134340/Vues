<script setup>
import { computed } from 'vue'
import { coverBadgeWidth, coverPalette, splitTitle } from '@/utils/palette'

const props = defineProps({
  item: { type: Object, required: true },
})

const uid = `cover-${Math.random().toString(36).slice(2, 9)}`
const palette = computed(() => coverPalette(props.item))
const lines = computed(() => splitTitle(props.item.title))
const badgeWidth = computed(() => coverBadgeWidth(palette.value.label, palette.value.type))

const fontSize = computed(() => {
  if (lines.value.length > 1) return 66
  const length = props.item.title.length
  if (length <= 2) return 104
  if (length <= 4) return 84
  return 72
})

const lineHeight = computed(() => Math.round(fontSize.value * 1.24))
const titleTop = computed(() => 428 - ((lines.value.length - 1) * lineHeight.value) / 2)
const creatorY = computed(
  () => titleTop.value + (lines.value.length - 1) * lineHeight.value + 62,
)

const dots = []
for (let row = 0; row < 4; row++) {
  for (let col = 0; col < 4; col++) {
    dots.push({ x: 432 + col * 36, y: 126 + row * 36 })
  }
}
</script>

<template>
  <svg class="cover-art" viewBox="0 0 600 900" role="img" :aria-label="`${item.title} 的占位封面`">
    <defs>
      <linearGradient :id="`${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" :stop-color="palette.from" />
        <stop offset="1" :stop-color="palette.to" />
      </linearGradient>
      <radialGradient :id="`${uid}-glow`" cx="0.78" cy="0.12" r="0.72">
        <stop offset="0" :stop-color="palette.accent" stop-opacity="0.55" />
        <stop offset="1" :stop-color="palette.accent" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`${uid}-fade`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.36" />
      </linearGradient>
    </defs>

    <rect width="600" height="900" :fill="`url(#${uid}-bg)`" />
    <rect width="600" height="900" :fill="`url(#${uid}-glow)`" />

    <circle cx="505" cy="655" r="235" fill="#fff" opacity="0.05" />
    <circle
      cx="505"
      cy="655"
      r="164"
      fill="none"
      stroke="#fff"
      stroke-opacity="0.16"
      stroke-width="2"
    />
    <circle
      cx="505"
      cy="655"
      r="92"
      fill="none"
      stroke="#fff"
      stroke-opacity="0.12"
      stroke-width="2"
    />
    <path
      d="M -30 705 Q 290 520 630 745"
      fill="none"
      :stroke="palette.accent"
      stroke-opacity="0.3"
      stroke-width="2"
    />
    <circle v-for="(dot, index) in dots" :key="index" :cx="dot.x" :cy="dot.y" r="2.4" fill="#fff" opacity="0.16" />

    <g font-family="'Noto Sans SC','Source Han Sans SC','PingFang SC','Microsoft YaHei',system-ui,sans-serif">
      <g transform="translate(52,58)">
        <rect :width="badgeWidth" height="44" rx="22" fill="#000" opacity="0.26" />
        <circle cx="26" cy="22" r="5" :fill="palette.accent" />
        <text x="44" y="29" font-size="20" letter-spacing="1" fill="#fff" opacity="0.92">
          {{ palette.label }} · {{ palette.type.toUpperCase() }}
        </text>
      </g>

      <rect x="52" y="352" width="64" height="6" rx="3" :fill="palette.accent" />
      <text
        v-for="(line, index) in lines"
        :key="line + index"
        x="52"
        :y="titleTop + index * lineHeight"
        :font-size="fontSize"
        font-weight="700"
        letter-spacing="2"
        fill="#fff"
      >
        {{ line }}
      </text>
      <text v-if="item.creator" x="52" :y="creatorY" font-size="27" fill="#fff" opacity="0.78">
        {{ item.creator }}
      </text>

      <rect y="700" width="600" height="200" :fill="`url(#${uid}-fade)`" />
      <line x1="52" y1="790" x2="548" y2="790" stroke="#fff" stroke-opacity="0.18" />
      <text v-if="item.year" x="52" y="830" font-size="23" fill="#fff" opacity="0.55">
        {{ item.year }}
      </text>
      <text
        x="548"
        y="830"
        text-anchor="end"
        font-size="19"
        letter-spacing="4"
        fill="#fff"
        opacity="0.45"
      >
        MINI SHELF
      </text>
    </g>
  </svg>
</template>

<style scoped>
.cover-art {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
