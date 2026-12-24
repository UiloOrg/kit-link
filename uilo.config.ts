import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'ULink',
      slug: 'link',
      siteId: 'kit',
      sitePath: 'components/link',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      examplesOrder: ['BasicDemo', 'FeaturesDemo', 'RouterDemo', 'GuardDemo', 'RouterFeaturesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
