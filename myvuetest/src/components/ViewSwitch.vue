<script setup>
const props = defineProps({
  modelValue: { type: String, default: 'card' },
})

const emit = defineEmits(['update:modelValue'])

function setView(value) {
  if (props.modelValue !== value) emit('update:modelValue', value)
}
</script>

<template>
  <div class="view-switch" role="group" aria-label="展示形态">
    <button
      type="button"
      class="view-btn"
      :class="{ active: modelValue === 'card' }"
      :aria-pressed="modelValue === 'card'"
      v-tip="'卡片视图：以封面网格展示'"
      @click="setView('card')"
    >
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
        <rect x="1.6" y="1.6" width="5.4" height="5.4" rx="1.2" stroke="currentColor" stroke-width="1.4" />
        <rect x="9" y="1.6" width="5.4" height="5.4" rx="1.2" stroke="currentColor" stroke-width="1.4" />
        <rect x="1.6" y="9" width="5.4" height="5.4" rx="1.2" stroke="currentColor" stroke-width="1.4" />
        <rect x="9" y="9" width="5.4" height="5.4" rx="1.2" stroke="currentColor" stroke-width="1.4" />
      </svg>
      卡片
    </button>
    <button
      type="button"
      class="view-btn"
      :class="{ active: modelValue === 'list' }"
      :aria-pressed="modelValue === 'list'"
      v-tip="'列表视图：一行显示一条的详细信息'"
      @click="setView('list')"
    >
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
        <circle cx="2.6" cy="3.4" r="1.1" fill="currentColor" />
        <circle cx="2.6" cy="8" r="1.1" fill="currentColor" />
        <circle cx="2.6" cy="12.6" r="1.1" fill="currentColor" />
        <path
          d="M5.6 3.4h8.4M5.6 8h8.4M5.6 12.6h8.4"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
        />
      </svg>
      列表
    </button>
  </div>
</template>

<style scoped>
.view-switch {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.view-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 12px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--text-soft);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease,
    box-shadow 0.18s ease;
}

.view-btn:hover {
  color: var(--primary);
}

.view-btn.active {
  background: var(--surface);
  color: var(--primary);
  box-shadow: var(--shadow-sm);
}

.view-btn:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

@media (max-width: 720px) {
  .view-switch {
    width: 100%;
  }

  .view-btn {
    flex: 1;
  }
}
</style>
