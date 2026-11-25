import type { RouteLocationRaw } from 'vue-router';

/** 链接视觉层级。 */
export type LinkVariant = 'primary' | 'muted' | 'danger';

/** 链接属性。 */
export interface Props {
  /** 跳转地址（普通链接）。 */
  href?: string;
  /**
   * 路由目标；提供时经 `@uilo/kit-location` 导航并计算激活态。
   * @en Route target; navigates through `@uilo/kit-location` and computes active state.
   */
  to?: RouteLocationRaw;
  /**
   * 路由跳转使用 replace。
   * @default false
   */
  replace?: boolean;
  /**
   * 打开方式。
   * @default '_self'
   */
  target?: '_self' | '_blank';
  /**
   * 视觉层级。
   * @default 'primary'
   */
  variant?: LinkVariant;
  /**
   * 是否显示下划线。
   * @default false
   */
  underline?: boolean;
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

/** 自定义渲染插槽参数。 */
export interface CustomSlotProps {
  /** 最终渲染地址。 */
  href: string | undefined;
  /** 是否命中当前路由。 */
  isActive: boolean;
  /** 是否精确命中当前路由。 */
  isExactActive: boolean;
  /** 执行导航。 */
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
