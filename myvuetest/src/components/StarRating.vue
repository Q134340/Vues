<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  readonly: { type: Boolean, default: false },
  size: { type: String, default: '1.05rem' },
  showValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const hovered = ref(0)

const display = computed(() => (props.readonly ? props.modelValue : hovered.value || props.modelValue))

function pick(score) {
  if (props.readonly) return
  emit('update:modelValue', score === props.modelValue ? 0 : score)
}
</script>

<template>
  <div class="star-rating" :class="{ readonly }" :style="{ fontSize: size }" @mouseleave="hovered = 0">
    <button
      v-for="score in 5"
      :key="score"
      type="button"
      class="star"
      :class="{ on: score <= display }"
      :disabled="readonly"
      :aria-label="`${score} 星`"
<<<<<<< HEAD
      v-tip="readonly ? '' : `点亮 ${score} 星，再点一次可清零`"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      @mouseenter="!readonly && (hovered = score)"
      @focus="!readonly && (hovered = score)"
      @blur="hovered = 0"
      @click="pick(score)"
    >
      ★
    </button>
    <span v-if="showValue" class="value">{{ modelValue > 0 ? modelValue.toFixed(1) : '未评分' }}</span>
  </div>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  line-height: 1;
}

.star {
  border: none;
  background: none;
  padding: 0;
  color: var(--border-strong);
  cursor: pointer;
  transition:
    color 0.15s ease,
    transform 0.15s ease;
}

.star.on {
  color: #f5a524;
}

.star:not(:disabled):hover {
  transform: scale(1.16);
}

.readonly .star {
  cursor: default;
  transform: none;
}

.value {
  margin-left: 6px;
  font-size: 0.8rem;
  color: var(--text-soft);
}
</style>
