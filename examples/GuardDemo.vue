<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide, ref } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import { ULink } from '@uilo/kit-link';

const Page = { render: () => null };
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: Page },
    { path: '/apps', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({
    throttle: false,
    openExternal: () => undefined,
    strategies: [createRouterStrategy({ router })],
  }),
);

const allowed = ref(false);
const beforeNavigate = (): boolean => allowed.value;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">守卫拦截</h3>
      <ULink :to="'/apps'" :before-navigate="beforeNavigate">
        受守卫保护（当前{{ allowed ? '允许' : '阻止' }}）
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <ULink :to="'/apps'" disabled>已禁用</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部链接</h3>
      <ULink href="https://example.com">外部链接</ULink>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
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
