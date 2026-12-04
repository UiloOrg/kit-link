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
    { path: '/settings', component: Page },
  ],
});

provide(
  LOCATION_KEY,
  createLocation({ throttle: false, strategies: [createRouterStrategy({ router })] }),
);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic router link</h3>
      <ULink :to="'/apps'">Apps</ULink>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Muted style</h3>
      <ULink :to="'/settings'" variant="muted" underline>Settings</ULink>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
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
