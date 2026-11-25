# ULink Link

English | [简体中文](https://github.com/UiloOrg/kit-link/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Link for plain URLs and in-app routes (via kit-location), with active state, navigation guards and custom rendering.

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
- `RouterDemo.en-US.vue`: In-app routes
- `GuardDemo.en-US.vue`: Guard and disabled state
- `RouterFeaturesDemo.en-US.vue`: Replace, new tab and custom rendering

## API

### Props

| Prop                | Type                                                                                                  | Default             | Description                                                                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `href?`             | `string`                                                                                              | `—`                 | Link URL; clicks always navigate through `@uilo/kit-location` (external links follow strategies); a built-in default instance is used when the host provides none. |
| `to?`               | `RouteLocationRaw`                                                                                    | `—`                 | Route target; navigates through kit-location.                                                                                                                      |
| `replace?`          | `boolean`                                                                                             | `false`             | Use replace instead of push.                                                                                                                                       |
| `target?`           | `'_self' \| '_blank'`                                                                                 | `'_self'`           | Open target; `_blank` always goes through `location.openExternal` (the default instance uses `window.open`).                                                       |
| `variant?`          | `LinkVariant`                                                                                         | `'primary'`         | Visual hierarchy.                                                                                                                                                  |
| `underline?`        | `boolean`                                                                                             | `false`             | Whether underlined.                                                                                                                                                |
| `rel?`              | `string`                                                                                              | `—`                 | Link rel attribute; defaults to noopener noreferrer for _blank.                                                                                                    |
| `disabled?`         | `boolean`                                                                                             | `false`             | Whether disabled.                                                                                                                                                  |
| `activeClass?`      | `string`                                                                                              | `'is-active'`       | Class applied when the route is active.                                                                                                                            |
| `exactActiveClass?` | `string`                                                                                              | `'is-exact-active'` | Class applied when the route matches exactly.                                                                                                                      |
| `ariaCurrentValue?` | `'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'`                             | `'page'`            | aria-current value when the route matches exactly.                                                                                                                 |
| `beforeNavigate?`   | `(     to: RouteLocationRaw \| undefined,     event?: MouseEvent,   ) => boolean \| Promise<boolean>` | `—`                 | Navigation guard; return false to cancel.                                                                                                                          |
| `custom?`           | `boolean`                                                                                             | `false`             | Renderless mode exposing href and state via slot.                                                                                                                  |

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

| Slot         | Payload | Description                                           |
| ------------ | ------- | ----------------------------------------------------- |
| `default`    | —       | Link text.                                            |
| `icon`       | —       | —                                                     |
| `icon-right` | —       | —                                                     |
| `custom`     | —       | Custom renderer with href, active state and navigate. |

### Type definitions

#### `LinkVariant`

链接视觉层级。

```ts
'primary' | 'muted' | 'danger';
```

#### `CustomSlotProps`

自定义渲染插槽参数。

| Field           | Type                                    | Default | Description            |
| --------------- | --------------------------------------- | ------- | ---------------------- |
| `href`          | `string \| undefined`                   | `—`     | 最终渲染地址。         |
| `isActive`      | `boolean`                               | `—`     | 是否命中当前路由。     |
| `isExactActive` | `boolean`                               | `—`     | 是否精确命中当前路由。 |
| `navigate`      | `(event?: MouseEvent) => Promise<void>` | `—`     | 执行导航。             |
