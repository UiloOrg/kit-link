# ULink 链接

简体中文 | [English](https://github.com/UiloOrg/kit-link/blob/main/README.en.md)

> 自动生成，请修改 `src/*.types.ts`（或组件 `<script>` 块）的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

基础锚点链接，支持内部与外部地址；站内路由跳转请使用 URouterLink。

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

## API

### 属性

| 属性         | 类型                  | 默认值      | 说明                                                                 |
| ------------ | --------------------- | ----------- | -------------------------------------------------------------------- |
| `href?`      | `string`              | `—`         | 跳转地址。                                                           |
| `target?`    | `'_self' \| '_blank'` | `'_self'`   | 打开方式。                                                           |
| `variant?`   | `LinkVariant`         | `'primary'` | 视觉层级。                                                           |
| `underline?` | `boolean`             | `false`     | 是否显示下划线。                                                     |
| `rel?`       | `string`              | `—`         | 链接的 rel 属性；不传时 target=_blank 自动使用 noopener noreferrer。 |
| `disabled?`  | `boolean`             | `false`     | 是否禁用。                                                           |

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

| 插槽         | 参数 | 说明       |
| ------------ | ---- | ---------- |
| `default`    | —    | 链接文本。 |
| `icon`       | —    | 左侧图标。 |
| `icon-right` | —    | 右侧图标。 |

### 类型定义

#### `LinkVariant`

链接视觉层级。

```ts
'primary' | 'muted' | 'danger';
```
