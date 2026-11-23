<script setup lang="ts">
import { computed, ref } from 'vue';

import type { Emits, Props, Slots } from './link.types';

const props = withDefaults(defineProps<Props>(), {
  target: '_self',
  variant: 'primary',
  underline: false,
  disabled: false,
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();

const linkEl = ref<HTMLAnchorElement | null>(null);
const classes = computed(() => [
  'u-link',
  `u-link--${props.variant}`,
  { 'is-underline': props.underline, 'is-disabled': props.disabled },
]);

const focus = (): void => linkEl.value?.focus();

const onClick = (event: MouseEvent): void => {
  if (props.disabled) {
    event.preventDefault();
    return;
  }
  emit('click', event);
};

defineExpose({ root: linkEl, focus });
</script>

<template>
  <a
    ref="linkEl"
    :href="disabled ? undefined : href"
    :target="target"
    :rel="rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)"
    :class="classes"
    :tabindex="disabled ? -1 : undefined"
    v-bind="disabled ? { 'aria-disabled': 'true' } : {}"
    @click="onClick"
  >
    <span v-if="$slots.icon" class="u-link__icon"><slot name="icon" /></span>
    <slot />
    <span v-if="$slots['icon-right']" class="u-link__icon"><slot name="icon-right" /></span>
  </a>
</template>

<style scoped>
.u-link {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-action-primary);
  text-decoration: none;
  cursor: pointer;
}

.u-link:hover {
  text-decoration: underline;
}

.u-link.is-underline {
  text-decoration: underline;
}

.u-link__icon {
  display: inline-flex;
  align-items: center;
}

.u-link--muted {
  color: var(--uilo-color-text-secondary);
}

.u-link--danger {
  color: var(--uilo-color-state-danger);
}

.u-link.is-disabled,
.u-link.is-disabled:hover {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
  text-decoration: none;
  user-select: none;
}

.u-link:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
