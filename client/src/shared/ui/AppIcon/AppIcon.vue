<template>
  <n-icon :size="sizePx" :color="resolvedColor">
    <slot />
  </n-icon>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
}>();

const sizes = {
  xs: 'var(--icon-size-xs)',
  sm: 'var(--icon-size-sm)',
  md: 'var(--icon-size-md)',
  lg: 'var(--icon-size-lg)',
  xl: 'var(--icon-size-xl)',
};

const sizePx = computed(() => sizes[props.size ?? 'md']);
const resolvedColor = computed(() => props.color);
</script>

<style scoped></style>
