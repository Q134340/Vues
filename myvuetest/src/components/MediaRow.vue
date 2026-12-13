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

const visibleTags = computed(() => (props.item.tags || []).slice(0, 3))
const extraTagCount = computed(() => Math.max(0, (props.item.tags?.length || 0) - 3))

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

const updatedText = computed(() => formatDate(props.item.updatedAt))

// 封面加载失败时回退到动态封面
const coverError = ref(false)
watch(
  () => props.item.coverUrl,
  () => {
    coverError.value = false
  },
)
</script>

<template>
  <article class="media-row">
    <RouterLink :to="to" class="row-cover" v-tip="`查看《${item.title}》的详情`">
      <img
        v-if="item.coverUrl && !coverError"
        :src="item.coverUrl"
        :alt="`${item.title} 封面`"
        loading="lazy"
        @error="coverError = true"
      />
      <CoverArt v-else :item="item" />
    </RouterLink>

    <div class="row-main">
      <div class="row-head">
        <RouterLink :to="to" class="row-title" v-tip="`查看《${item.title}》的详情`">
          {{ item.title }}
        </RouterLink>
        <span class="row-kind">
          {{ type.emoji }} {{ type.label }}
          <span v-if="item.year" class="row-year">· {{ item.year }}</span>
        </span>
      </div>

      <p class="row-creator">{{ item.creator || '未知作者' }}</p>

      <div v-if="visibleTags.length" class="row-tags">
        <span v-for="tag in visibleTags" :key="tag" class="tag">{{ tag }}</span>
        <span v-if="extraTagCount" class="tag tag-more">+{{ extraTagCount }}</span>
      </div>
    </div>

    <div class="row-side">
      <span
        class="row-status"
        :style="{
          color: status.color,
          backgroundColor: `color-mix(in srgb, ${status.color} 16%, var(--surface))`,
        }"
      >
        {{ status.emoji }} {{ status.label }}
      </span>

      <StarRating :model-value="item.rating" readonly size="0.8rem" show-value />

      <span v-if="updatedText" class="row-updated">更新于 {{ updatedText }}</span>
    </div>
  </article>
</template>

<style scoped>
.media-row {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease;
}

.media-row:hover {
  border-color: color-mix(in srgb, var(--primary) 30%, var(--border));
  background: color-mix(in srgb, var(--primary) 3%, var(--surface));
  box-shadow: var(--shadow);
}

.row-cover {
  width: 52px;
  aspect-ratio: 2 / 3;
  border-radius: 9px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.row-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.row-main {
  min-width: 0;
}

.row-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.row-title {
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.18s ease;
}

.row-title:hover {
  color: var(--primary);
}

.row-kind {
  flex: 0 0 auto;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-faint);
}

.row-creator {
  margin-top: 3px;
  font-size: 0.8rem;
  color: var(--text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-tags {
  display: flex;
  gap: 4px;
  margin-top: 7px;
  flex-wrap: wrap;
}

.row-tags .tag {
  font-size: 0.68rem;
  padding: 2px 8px;
}

.tag-more {
  color: var(--text-faint);
  background: var(--surface-2);
}

.row-side {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.row-status {
  flex: 0 0 auto;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
}

.row-updated {
  flex: 0 0 auto;
  font-size: 0.7rem;
  color: var(--text-faint);
  white-space: nowrap;
}

@media (max-width: 960px) {
  .row-updated {
    display: none;
  }
}

@media (max-width: 720px) {
  .media-row {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 12px;
    padding: 12px 14px;
  }

  .row-cover {
    width: 44px;
  }

  .row-side {
    grid-column: 2;
    justify-content: flex-start;
    gap: 12px;
    margin-top: 2px;
  }

  .row-year,
  .row-tags {
    display: none;
  }
}
</style>
