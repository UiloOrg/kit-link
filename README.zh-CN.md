# ULink 链接

[English](https://github.com/UiloOrg/kit-link/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

链接组件：支持普通地址与站内路由跳转（经 kit-location），带激活态、导航守卫与自定义渲染。

- 分类：基础
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-link](https://github.com/UiloOrg/kit-link)

## 安装

```bash
pnpm add @uilo/kit-link
```

## 使用

```vue
<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <ULink href="https://example.com" target="_blank">打开示例站点</ULink>
</template>
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：静音与禁用
- `RouterDemo.vue`：路由跳转
- `GuardDemo.vue`：守卫与禁用
- `RouterFeaturesDemo.vue`：替换、新窗口与自定义

## API

### 属性

| 属性                | 类型                                                                                                  | 默认值              | 说明                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `href?`             | `string`                                                                                              | `—`                 | 链接地址；点击统一经 `@uilo/kit-location` 导航（外链按策略打开）；宿主未提供 Location 时使用内置默认配置（等价原生跳转）。 |
| `to?`               | `RouteLocationRaw`                                                                                    | `—`                 | 路由目标；提供时经 `@uilo/kit-location` 导航并计算激活态。                                                                 |
| `replace?`          | `boolean`                                                                                             | `false`             | 路由跳转使用 replace。                                                                                                     |
| `target?`           | `'_self' \| '_blank'`                                                                                 | `'_self'`           | 打开方式；`_blank` 统一经 `location.openExternal`（默认实例使用 `window.open`）。                                          |
| `variant?`          | `LinkVariant`                                                                                         | `'primary'`         | 视觉层级。                                                                                                                 |
| `underline?`        | `boolean`                                                                                             | `false`             | 是否显示下划线。                                                                                                           |
| `rel?`              | `string`                                                                                              | `—`                 | 链接的 rel 属性；不传时 target=_blank 自动使用 noopener noreferrer。                                                       |
| `disabled?`         | `boolean`                                                                                             | `false`             | 是否禁用。                                                                                                                 |
| `activeClass?`      | `string`                                                                                              | `'is-active'`       | 路由命中的类名。                                                                                                           |
| `exactActiveClass?` | `string`                                                                                              | `'is-exact-active'` | 路由精确命中的类名。                                                                                                       |
| `ariaCurrentValue?` | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'`                             | `'page'`            | 精确命中时 aria-current 的值。                                                                                             |
| `beforeNavigate?`   | `(     to: RouteLocationRaw \| undefined,     event?: MouseEvent,   ) => boolean \| Promise<boolean>` | `—`                 | 导航守卫；返回 false 取消跳转。                                                                                            |
| `custom?`           | `boolean`                                                                                             | `false`             | 自定义渲染模式，通过插槽暴露 href 与状态。                                                                                 |

### 事件

| 事件    | 参数                  | 说明         |
| ------- | --------------------- | ------------ |
| `click` | `[event: MouseEvent]` | 点击时触发。 |

### 实例方法

| 方法    | 类型                        | 说明       |
| ------- | --------------------------- | ---------- |
| `root`  | `HTMLAnchorElement \| null` | 根元素。   |
| `focus` | `() => void`                | 聚焦链接。 |

### 插槽

| 插槽         | 参数 | 说明         |
| ------------ | ---- | ------------ |
| `default`    | —    | 链接文本。   |
| `icon`       | —    | 左侧图标。   |
| `icon-right` | —    | 右侧图标。   |
| `custom`     | —    | 自定义渲染。 |

### 类型定义

#### `LinkVariant`

链接视觉层级。

```ts
'primary' | 'muted' | 'danger';
```

#### `CustomSlotProps`

自定义渲染插槽参数。

| 字段            | 类型                                    | 默认值 | 说明                   |
| --------------- | --------------------------------------- | ------ | ---------------------- |
| `href`          | `string \| undefined`                   | `—`    | 最终渲染地址。         |
| `isActive`      | `boolean`                               | `—`    | 是否命中当前路由。     |
| `isExactActive` | `boolean`                               | `—`    | 是否精确命中当前路由。 |
| `navigate`      | `(event?: MouseEvent) => Promise<void>` | `—`    | 执行导航。             |
