<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  hint: { type: String, default: '' },
  icon: { type: String, default: '✦' },
  tone: { type: String, default: 'primary' },
})
</script>

<template>
  <div class="stat-card card" :class="`tone-${tone}`">
    <div class="stat-icon">{{ icon }}</div>
    <div class="stat-content">
      <span class="stat-label">{{ label }}</span>
      <strong class="stat-value">{{ value }}</strong>
      <span v-if="hint" class="stat-hint">{{ hint }}</span>
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px 20px;
  --tone: var(--primary);
}

.tone-success {
  --tone: var(--success);
}

.tone-warning {
  --tone: var(--warning);
}

.tone-danger {
  --tone: var(--danger);
}

.stat-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  border-radius: 13px;
  background: color-mix(in srgb, var(--tone) 14%, transparent);
  color: var(--tone);
  font-size: 1.15rem;
}

.stat-content {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.stat-label {
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-faint);
}

.stat-value {
  font-size: 1.65rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.stat-hint {
  font-size: 0.75rem;
  color: var(--text-soft);
}
</style>
