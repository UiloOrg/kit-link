# ULink 链接

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

文本链接，支持内部与外部跳转。

- 分类：基础
- 起始版本：0.1.0
- 文档：[link](../../../docs/components/link.md)

## 安装

```bash
pnpm add @uilo/kit-link
```

按需引入样式：

```ts
import '@uilo/kit-link/style.css';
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

## API

### 属性

| 属性         | 类型          | 默认值      | 说明             |
| ------------ | ------------- | ----------- | ---------------- |
| `href?`      | `string`      | `—`         | 跳转地址。       |
| `target?`    | `'_self'      | '_blank'`   | `'_self'`        | 打开方式。 |
| `variant?`   | `LinkVariant` | `'primary'` | 视觉层级。       |
| `underline?` | `boolean`     | `false`     | 是否显示下划线。 |
| `disabled?`  | `boolean`     | `false`     | 是否禁用。       |

### 事件

| 事件    | 参数                  | 说明         |
| ------- | --------------------- | ------------ |
| `click` | `[event: MouseEvent]` | 点击时触发。 |

### 插槽

| 插槽      | 说明       |
| --------- | ---------- |
| `default` | 链接文本。 |

## 示例

- `BasicDemo.vue`：基础用法
