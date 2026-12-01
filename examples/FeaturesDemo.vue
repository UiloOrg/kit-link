<script setup lang="ts">
import { ULink } from '@uilo/kit-link';
</script>

<template>
  <div class="link-features">
    <section class="demo-item">
      <h3 class="demo-item__title">语义色</h3>
      <div class="link-features__row">
        <ULink href="#link-features" variant="primary">主要</ULink>
        <ULink href="#link-features" variant="muted">次要</ULink>
        <ULink href="#link-features" variant="success">成功</ULink>
        <ULink href="#link-features" variant="warning">警告</ULink>
        <ULink href="#link-features" variant="info">信息</ULink>
        <ULink href="#link-features" variant="danger">危险</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部链接</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener" underline>
        外部链接（带下划线）
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">下划线模式</h3>
      <div class="link-features__row">
        <ULink href="#link-features" underline="always">始终</ULink>
        <ULink href="#link-features" underline="hover">悬停</ULink>
        <ULink href="#link-features" underline="never">从不</ULink>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <ULink href="#link-features" disabled>禁用链接</ULink>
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
