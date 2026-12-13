<script setup>
import { computed, ref, watch } from 'vue'
import CoverArt from './CoverArt.vue'
import StarRating from './StarRating.vue'
import { statusMeta, typeMeta } from '@/utils/constants'

const props = defineProps({
  item: { type: Object, required: true },
})

const type = computed(() => typeMeta(props.item.type))
const status = computed(() => statusMeta(props.item.status, props.item.type))
const to = computed(() => ({ name: 'detail', params: { id: props.item.id } }))

// 封面地址失效时回退到动态封面，避免出现破图
const coverError = ref(false)
watch(
  () => props.item.coverUrl,
  () => {
    coverError.value = false
  },
)
</script>

<template>
  <article class="media-card">
<<<<<<< HEAD
    <RouterLink :to="to" class="cover-link" v-tip="`查看《${item.title}》的详情`">
=======
    <RouterLink :to="to" class="cover-link">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      <div class="cover">
        <img
          v-if="item.coverUrl && !coverError"
          :src="item.coverUrl"
          :alt="`${item.title} 封面`"
          loading="lazy"
          @error="coverError = true"
        />
        <CoverArt v-else :item="item" />
        <span
          class="status-badge"
          :style="{
            color: status.color,
            backgroundColor: `color-mix(in srgb, ${status.color} 18%, var(--surface))`,
          }"
        >
          {{ status.emoji }} {{ status.label }}
        </span>
      </div>
    </RouterLink>

    <div class="body">
      <div class="meta-row">
        <span class="type">{{ type.emoji }} {{ type.label }}</span>
        <span v-if="item.year" class="year">{{ item.year }}</span>
      </div>

<<<<<<< HEAD
      <RouterLink :to="to" class="title" v-tip="`查看《${item.title}》的详情`">{{ item.title }}</RouterLink>
=======
      <RouterLink :to="to" class="title">{{ item.title }}</RouterLink>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      <p class="creator">{{ item.creator || '未知作者' }}</p>

      <div class="footer">
        <StarRating :model-value="item.rating" readonly size="0.92rem" />
        <div v-if="item.tags?.length" class="tags">
          <span v-for="tag in item.tags.slice(0, 2)" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.media-card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    border-color 0.22s ease;
}

.media-card:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--primary) 35%, var(--border));
  box-shadow: var(--shadow);
}

.cover-link {
  display: block;
}

.cover {
  position: relative;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  background: var(--surface-2);
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.media-card:hover .cover img {
  transform: scale(1.04);
}

.status-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}

.body {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 14px 16px 16px;
}

.meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-faint);
  letter-spacing: 0.02em;
}

.title {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  transition: color 0.18s ease;
}

.title:hover {
  color: var(--primary);
}

.creator {
  font-size: 0.82rem;
  color: var(--text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
  flex-wrap: wrap;
}

.tags {
  display: flex;
  gap: 4px;
}

.tags .tag {
  font-size: 0.68rem;
  padding: 2px 8px;
}
</style>
