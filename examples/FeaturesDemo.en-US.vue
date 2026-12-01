<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <div class="link-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Semantic colors</h3>
      <div class="link-features__row">
        <ULink href="#link-features" variant="primary">Primary</ULink>
        <ULink href="#link-features" variant="muted">Muted</ULink>
        <ULink href="#link-features" variant="success">Success</ULink>
        <ULink href="#link-features" variant="warning">Warning</ULink>
        <ULink href="#link-features" variant="info">Info</ULink>
        <ULink href="#link-features" variant="danger">Danger</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">External link</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener" underline>
        External link (underlined)
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Underline modes</h3>
      <div class="link-features__row">
        <ULink href="#link-features" underline="always">Always</ULink>
        <ULink href="#link-features" underline="hover">Hover</ULink>
        <ULink href="#link-features" underline="never">Never</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <ULink href="#link-features" disabled>Disabled link</ULink>
    </section>
  </div>
</template>

<style scoped>
.link-features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-4);
}

.link-features__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
