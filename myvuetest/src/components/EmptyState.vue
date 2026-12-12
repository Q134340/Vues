<script setup>
defineProps({
  emoji: { type: String, default: '🗂️' },
  title: { type: String, default: '这里还空着' },
  description: { type: String, default: '换个筛选条件，或者添加一条新的收藏。' },
})
</script>

<template>
  <div class="empty">
    <span class="empty-emoji" aria-hidden="true">{{ emoji }}</span>
    <h3>{{ title }}</h3>
    <p class="small">{{ description }}</p>
    <slot />
  </div>
</template>
