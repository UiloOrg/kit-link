import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'ULink',
      slug: 'link',
      siteId: 'kit',
      sitePath: 'components/link',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      since: '0.1.0',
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
