<script setup lang="ts">
import { LOCATION_KEY, createLocation, createRouterStrategy } from '@uilo/kit-navigation';
import { provide } from 'vue';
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
</script>

<template>
  <div class="link-router-features">
    <section class="demo-item">
      <h3 class="demo-item__title">首页（replace）</h3>
      <ULink
        to="/"
        replace
        active-class="is-current"
        exact-active-class="is-current-exact"
        aria-current-value="page"
      >
        首页（replace）
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">外部链接</h3>
      <ULink href="https://example.com" target="_blank" rel="noopener noreferrer"> 外部链接 </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <ULink href="#link-router-features" disabled>禁用链接</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">链接样式</h3>
      <ULink href="#link-router-features" custom>
        <template #custom="{ href, isActive, navigate }">
          <a :href="href" class="link-router-features__custom" @click.prevent="navigate($event)">
            自定义渲染（{{ isActive ? '激活' : '未激活' }}）
          </a>
        </template>
      </ULink>
    </section>
  </div>
</template>

<style scoped>
.link-router-features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.link-router-features__custom {
  color: var(--uilo-color-action-primary);
  text-decoration: underline;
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
