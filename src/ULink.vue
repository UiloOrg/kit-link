<script setup lang="ts">
import { LOCATION_KEY, type Location, type LocationLike } from '@uilo/kit-location';
import { computed, inject, onBeforeUnmount, ref, shallowRef } from 'vue';

import type { Emits, Props, Slots } from './link.types';

const props = withDefaults(defineProps<Props>(), {
  href: '',
  to: undefined,
  replace: false,
  target: '_self',
  rel: undefined,
  variant: 'primary',
  underline: false,
  disabled: false,
  activeClass: 'is-active',
  exactActiveClass: 'is-exact-active',
  ariaCurrentValue: 'page',
  beforeNavigate: undefined,
  custom: false,
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();

const location = inject(LOCATION_KEY, null);
const revision = shallowRef(0);
const stopLocationWatch = location?.onChange(() => {
  revision.value += 1;
});
onBeforeUnmount(() => stopLocationWatch?.());

const linkEl = ref<HTMLAnchorElement | null>(null);
const resolvedHref = computed<string | undefined>(() => {
  if (props.to === undefined) return props.href;
  return location ? location.href(props.to as LocationLike) : undefined;
});
const isActive = computed(() => {
  void revision.value;
  return props.to !== undefined && Boolean(location?.isActive(props.to as LocationLike));
});
const isExactActive = computed(() => {
  void revision.value;
  return (
    props.to !== undefined && Boolean(location?.isActive(props.to as LocationLike, { exact: true }))
  );
});
const stateAttrs = computed<Record<string, unknown>>(() => ({
  ...(props.disabled ? { 'aria-disabled': 'true' } : {}),
  ...(isExactActive.value ? { 'aria-current': props.ariaCurrentValue } : {}),
}));

const classes = computed(() => [
  'u-link',
  `u-link--${props.variant}`,
  {
    'is-underline': props.underline,
    'is-disabled': props.disabled,
    [props.activeClass]: isActive.value,
    [props.exactActiveClass]: isExactActive.value,
  },
]);

const focus = (): void => linkEl.value?.focus();

const isModifiedClick = (event?: MouseEvent): boolean =>
  Boolean(
    event &&
    (event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0),
  );

const runGuard = async (event?: MouseEvent): Promise<boolean> =>
  (await props.beforeNavigate?.(props.to, event)) ?? true;

const navigationTarget = (): LocationLike | undefined =>
  (props.to ?? props.href) as LocationLike | undefined;

const openInNewTab = async (current: Location, url: string): Promise<void> => {
  await current.openExternal(url, '_blank');
};

const goToTarget = async (current: Location, target: LocationLike): Promise<void> => {
  await (props.replace ? current.replace(target) : current.push(target));
};

const navigate = async (event?: MouseEvent): Promise<void> => {
  if (props.disabled) {
    event?.preventDefault();
    return;
  }
  if (event) emit('click', event);
  const current = location;
  const target = navigationTarget();
  if (!current || !target || isModifiedClick(event)) return;
  event?.preventDefault();
  if (!(await runGuard(event))) return;
  if (props.target === '_blank') {
    await openInNewTab(current, resolvedHref.value ?? props.href);
    return;
  }
  await goToTarget(current, target);
};

defineExpose({ root: linkEl, focus });
</script>

<template>
  <slot
    v-if="custom"
    name="custom"
    :href="resolvedHref"
    :is-active="isActive"
    :is-exact-active="isExactActive"
    :navigate="navigate"
  />
  <a
    v-else
    ref="linkEl"
    :href="disabled ? undefined : resolvedHref"
    :target="target"
    :rel="rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)"
    :class="classes"
    :tabindex="disabled ? -1 : undefined"
    v-bind="stateAttrs"
    @click="navigate"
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
