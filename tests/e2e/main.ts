import { createApp, defineComponent, h } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import GuardDemo from '../../examples/GuardDemo.vue';
import RouterDemo from '../../examples/RouterDemo.vue';
import RouterFeaturesDemo from '../../examples/RouterFeaturesDemo.vue';

const App = defineComponent({
  setup() {
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'features' }, [h(FeaturesDemo)]),
        h('section', { id: 'router' }, [h(RouterDemo)]),
        h('section', { id: 'guard' }, [h(GuardDemo)]),
        h('section', { id: 'router-features' }, [h(RouterFeaturesDemo)]),
      ]);
  },
});

createApp(App).mount('#app');
