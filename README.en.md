# ULink Link

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Text link for internal and external navigation.

- Category：Basic
- Since：0.1.0
- Docs：[link](../../../docs/en/components/link.md)

## Install

```bash
pnpm add @uilo/kit-link
```

Import styles：

```ts
import '@uilo/kit-link/style.css';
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

## API

### Props

| Prop         | Type          | Default     | Description         |
| ------------ | ------------- | ----------- | ------------------- |
| `href?`      | `string`      | `—`         | Destination.        |
| `target?`    | `'_self'      | '_blank'`   | `'_self'`           | Open target. |
| `variant?`   | `LinkVariant` | `'primary'` | Visual hierarchy.   |
| `underline?` | `boolean`     | `false`     | Whether underlined. |
| `disabled?`  | `boolean`     | `false`     | Whether disabled.   |

### Events

| Event   | Payload               | Description       |
| ------- | --------------------- | ----------------- |
| `click` | `[event: MouseEvent]` | Emitted on click. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | Link text.  |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
