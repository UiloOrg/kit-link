# ULink Link

English | [简体中文](https://github.com/UiloOrg/kit-link/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in `src/*.types.ts` (or the component `<script>` block) or `src/meta.ts`, then run `pnpm docs:gen`.

Text link for internal and external navigation.

- Category：Basic
- Since：0.1.0
- Repository：[UiloOrg/kit-link](https://github.com/UiloOrg/kit-link)

## Install

```bash
pnpm add @uilo/kit-link
```

## Usage

```vue
<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <ULink href="https://example.com" target="_blank">Open example site</ULink>
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Muted and disabled

## API

### Props

| Prop         | Type                  | Default     | Description                                                     |
| ------------ | --------------------- | ----------- | --------------------------------------------------------------- |
| `href?`      | `string`              | `—`         | Destination.                                                    |
| `target?`    | `'_self' \| '_blank'` | `'_self'`   | Open target.                                                    |
| `variant?`   | `LinkVariant`         | `'primary'` | Visual hierarchy.                                               |
| `underline?` | `boolean`             | `false`     | Whether underlined.                                             |
| `rel?`       | `string`              | `—`         | Link rel attribute; defaults to noopener noreferrer for _blank. |
| `disabled?`  | `boolean`             | `false`     | Whether disabled.                                               |

### Events

| Event   | Payload               | Description       |
| ------- | --------------------- | ----------------- |
| `click` | `[event: MouseEvent]` | Emitted on click. |

### Exposed API

| Method  | Type                        | Description |
| ------- | --------------------------- | ----------- |
| `root`  | `HTMLAnchorElement \| null` | —           |
| `focus` | `() => void`                | —           |

### Slots

| Slot         | Payload | Description |
| ------------ | ------- | ----------- |
| `default`    | —       | Link text.  |
| `icon`       | —       | —           |
| `icon-right` | —       | —           |

### Type definitions

#### `LinkVariant`

链接视觉层级。

```ts
'primary' | 'muted' | 'danger';
```
