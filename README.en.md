# ULink Link

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
- `FeaturesDemo.en-US.vue`: Variants and states

## API

### Props

| Prop         | Type          | Default     | Description                                                     |
| ------------ | ------------- | ----------- | --------------------------------------------------------------- |
| `href?`      | `string`      | `—`         | Destination.                                                    |
| `target?`    | `'_self'      | '_blank'`   | `'_self'`                                                       | Open target. |
| `variant?`   | `LinkVariant` | `'primary'` | Visual hierarchy.                                               |
| `underline?` | `boolean`     | `false`     | Whether underlined.                                             |
| `rel?`       | `string`      | `—`         | Link rel attribute; defaults to noopener noreferrer for _blank. |
| `disabled?`  | `boolean`     | `false`     | Whether disabled.                                               |

### Events

| Event   | Payload               | Description       |
| ------- | --------------------- | ----------------- |
| `click` | `[event: MouseEvent]` | Emitted on click. |

### Slots

| Slot         | Description |
| ------------ | ----------- |
| `default`    | Link text.  |
| `icon`       | —           |
| `icon-right` | —           |
