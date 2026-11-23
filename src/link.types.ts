/** 链接视觉层级。 */
export type LinkVariant = 'primary' | 'muted' | 'danger';

/** 链接属性。 */
export interface Props {
  /** 跳转地址。 */
  href?: string;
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
}

/** 链接事件。 */
export interface Emits {
  /** 点击时触发。 */
  click: [event: MouseEvent];
}

/** 链接插槽。 */
export interface Slots {
  /** 链接文本。 */
  default: () => unknown;
  /** 左侧图标。 */
  icon: () => unknown;
  /** 右侧图标。 */
  'icon-right': () => unknown;
}

/** 链接暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLAnchorElement | null;
  /** 聚焦链接。 */
  focus: () => void;
}
