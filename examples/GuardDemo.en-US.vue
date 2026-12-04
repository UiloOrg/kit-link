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
      <h3 class="demo-item__title">Router Link</h3>
      <ULink :to="'/apps'" :before-navigate="beforeNavigate">
        Guarded (currently {{ allowed ? 'allowed' : 'blocked' }})
      </ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <ULink :to="'/apps'" disabled>Disabled</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Link</h3>
      <ULink href="https://example.com">External link</ULink>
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
