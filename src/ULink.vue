<script lang="ts">
/**
 * 链接视觉层级。
 * @en Link visual hierarchy.
 */
export type LinkVariant = 'primary' | 'muted' | 'success' | 'warning' | 'info' | 'danger';

/** 链接属性。 */
export interface Props {
  /**
   * 链接地址；点击统一经 `@uilo/kit-navigation` 导航（外链按策略打开）；宿主未提供 Location 时使用内置默认配置（等价原生跳转）。
   * @en Link URL; clicks always navigate through `@uilo/kit-navigation` (external links follow strategies); a built-in default instance is used when the host provides none.
   */
  href?: string;
  /**
   * 路由目标；提供时经 `@uilo/kit-navigation` 导航并计算激活态。
   * @en Route target; navigates through `@uilo/kit-navigation` and computes active state.
   */
  to?: RouteLocationRaw;
  /**
   * 路由跳转使用 replace。
   * @default false
   */
  replace?: boolean;
  /**
   * 打开方式；`_blank` 统一经 `location.openExternal`（默认实例使用 `window.open`）。
   * @default '_self'
   * @en Open target; `_blank` always goes through `location.openExternal` (the default instance uses `window.open`).
   */
  target?: '_self' | '_blank';
  /**
   * 视觉层级。
   * @default 'primary'
   */
  variant?: LinkVariant;
  /**
   * 下划线模式；`true` 等价 `always`，`false` 等价 `hover`。
   * @default false
   * @en Underline mode; `true` means always and `false` means hover.
   */
  underline?: boolean | 'always' | 'hover' | 'never';
  /**
   * 链接的 rel 属性；不传时 target=_blank 自动使用 noopener noreferrer。
   * @en Link rel attribute; defaults to noopener noreferrer for _blank.
   */
  rel?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 路由命中的类名。
   * @default 'is-active'
   */
  activeClass?: string;
  /**
   * 路由精确命中的类名。
   * @default 'is-exact-active'
   */
  exactActiveClass?: string;
  /**
   * 精确命中时 aria-current 的值。
   * @default 'page'
   */
  ariaCurrentValue?: 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false';
  /**
   * 导航守卫；返回 false 取消跳转。
   * @en Navigation guard; return false to cancel.
   */
  beforeNavigate?: (
    to: RouteLocationRaw | undefined,
    event?: MouseEvent,
  ) => boolean | Promise<boolean>;
  /**
   * 自定义渲染模式，通过插槽暴露 href 与状态。
   * @default false
   */
  custom?: boolean;
}

/** 链接事件。 */
export interface Emits {
  /** 点击时触发。 */
  click: [event: MouseEvent];
}

/**
 * 自定义渲染插槽参数。
 * @en Custom render slot params.
 */
export interface CustomSlotProps {
  /**
   * 最终渲染地址。
   * @en Final rendered URL.
   */
  href: string | undefined;
  /**
   * 是否命中当前路由。
   * @en Whether it matches the current route.
   */
  isActive: boolean;
  /**
   * 是否精确命中当前路由。
   * @en Whether it exactly matches the current route.
   */
  isExactActive: boolean;
  /**
   * 执行导航。
   * @en Navigate.
   */
  navigate: (event?: MouseEvent) => Promise<void>;
}

/** 链接插槽。 */
export interface Slots {
  /** 链接文本。 */
  default: () => unknown;
  /** 左侧图标。 */
  icon: () => unknown;
  /** 右侧图标。 */
  'icon-right': () => unknown;
  /** 自定义渲染。 */
  custom: (props: CustomSlotProps) => unknown;
}

/** 链接暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLAnchorElement | null;
  /** 聚焦链接。 */
  focus: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import {
  LOCATION_KEY,
  createLocation,
  type Location,
  type LocationLike,
} from '@uilo/kit-navigation';
import { computed, inject, onBeforeUnmount, ref, shallowRef } from 'vue';

import type { RouteLocationRaw } from 'vue-router';

const rawProps = withDefaults(defineProps<Props>(), {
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
const props = useComponentProps('ULink', rawProps);
defineSlots<Slots>();

const location = inject(LOCATION_KEY, null) ?? createLocation();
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
    'is-underline': props.underline === true || props.underline === 'always',
    'is-underline-never': props.underline === 'never',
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

@media (hover: hover) and (pointer: fine) {
  .u-link:hover {
    text-decoration: underline;
  }
}

@media (pointer: coarse) {
  .u-link {
    min-height: max(var(--uilo-size-20), var(--uilo-control-height-touch-min));
  }
}

.u-link.is-underline {
  text-decoration: underline;
}

.u-link.is-underline-never,
.u-link.is-underline-never:hover {
  text-decoration: none;
}

.u-link__icon {
  display: inline-flex;
  align-items: center;
}

.u-link--muted {
  color: var(--uilo-color-text-secondary);
}

.u-link--success {
  color: var(--uilo-color-state-success);
}

.u-link--warning {
  color: var(--uilo-color-state-warning);
}

.u-link--info {
  color: var(--uilo-color-state-info);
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
</style>
