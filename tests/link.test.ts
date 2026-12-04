import {
  LOCATION_KEY,
  createExternalStrategy,
  createLocation,
  createRouterStrategy,
  type Location,
} from '@uilo/kit-navigation';
import { flushPromises, mount } from '@vue/test-utils';
import { h, type Plugin } from 'vue';
import { createMemoryHistory, createRouter, type RouteLocationRaw, type Router } from 'vue-router';
import { describe, expect, it, vi } from 'vitest';

import { ULink } from '../src';

const Page = { render: () => null };

const createTestRouter = (): Router =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Page },
      { path: '/apps', component: Page },
      { path: '/apps/:id', component: Page },
      { path: '/apps2', component: Page },
    ],
  });

const createLocationPlugin = (
  router: Router,
  config: { openExternal?: (url: string, target?: '_self' | '_blank') => void } = {},
): Plugin => {
  const location = createLocation({
    throttle: false,
    base: '',
    ...config,
    strategies: [createRouterStrategy({ router }), createExternalStrategy()],
  });
  return {
    install: (app) => {
      app.provide(LOCATION_KEY, location);
    },
  };
};

const mountLink = (
  router: Router,
  props: Record<string, unknown> = {},
  options: {
    custom?: (slotProps: Record<string, unknown>) => unknown;
    openExternal?: (url: string, target?: '_self' | '_blank') => void;
  } = {},
) =>
  mount(ULink, {
    props: { to: '/apps', ...props } as { to?: RouteLocationRaw },
    global: {
      plugins: [
        createLocationPlugin(
          router,
          options.openExternal ? { openExternal: options.openExternal } : {},
        ),
      ],
    },
    slots: options.custom
      ? { custom: (slotProps: Record<string, unknown>) => options.custom?.(slotProps) }
      : { default: () => '应用' },
  });

describe('ULink', () => {
  it('渲染地址与新窗口安全属性', () => {
    const wrapper = mount(ULink, { props: { href: 'https://example.com', target: '_blank' } });
    expect(wrapper.attributes('href')).toBe('https://example.com');
    expect(wrapper.attributes('rel')).toContain('noopener');
  });

  it('禁用时阻止跳转', async () => {
    const wrapper = mount(ULink, { props: { href: 'https://example.com', disabled: true } });
    expect(wrapper.attributes('href')).toBeUndefined();
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('渲染左右图标插槽', () => {
    const wrapper = mount(ULink, {
      props: { href: '#' },
      slots: {
        default: '文档',
        icon: '<span class="left-icon">+</span>',
        'icon-right': '<span class="right-icon">↗</span>',
      },
    });
    expect(wrapper.findAll('.u-link__icon')).toHaveLength(2);
    expect(wrapper.text()).toContain('文档');
  });

  it('支持三态下划线并兼容布尔值', () => {
    expect(mount(ULink, { props: { href: '#' } }).classes()).not.toContain('is-underline');
    expect(mount(ULink, { props: { href: '#', underline: true } }).classes()).toContain(
      'is-underline',
    );
    expect(mount(ULink, { props: { href: '#', underline: 'always' } }).classes()).toContain(
      'is-underline',
    );
    expect(mount(ULink, { props: { href: '#', underline: 'hover' } }).classes()).not.toContain(
      'is-underline',
    );
    expect(mount(ULink, { props: { href: '#', underline: 'never' } }).classes()).toContain(
      'is-underline-never',
    );
  });

  it('渲染语义色变体', () => {
    for (const variant of ['muted', 'success', 'warning', 'info', 'danger'] as const) {
      const wrapper = mount(ULink, { props: { href: '#', variant } });
      expect(wrapper.classes()).toContain(`u-link--${variant}`);
    }
  });

  it('to 由 Location 解析为 href', () => {
    const router = createTestRouter();
    const wrapper = mountLink(router);
    expect(wrapper.attributes('href')).toBe('/apps');
    expect(wrapper.text()).toContain('应用');
  });

  it('点击 to 经 Location 导航', async () => {
    const router = createTestRouter();
    const wrapper = mountLink(router);
    await wrapper.trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/apps');
  });

  it('replace 使用 Location 的 replace', async () => {
    const router = createTestRouter();
    const replace = vi.spyOn(router, 'replace');
    const wrapper = mountLink(router, { replace: true });
    await wrapper.trigger('click');
    await flushPromises();
    expect(replace).toHaveBeenCalled();
  });

  it('当前路由输出激活类与 aria-current', async () => {
    const router = createTestRouter();
    await router.push('/apps');
    const exact = mountLink(router);
    expect(exact.classes()).toContain('is-active');
    expect(exact.classes()).toContain('is-exact-active');
    expect(exact.attributes('aria-current')).toBe('page');

    const child = mountLink(router, { to: '/apps/7' });
    expect(child.classes()).not.toContain('is-exact-active');

    const parent = mountLink(router, { to: '/apps', activeClass: 'is-on' });
    expect(parent.classes()).toContain('is-on');
  });

  it('前缀匹配不会误伤同名相邻路径', async () => {
    const router = createTestRouter();
    await router.push('/apps2');
    const wrapper = mountLink(router, { to: '/apps' });
    expect(wrapper.classes()).not.toContain('is-active');
  });

  it('beforeNavigate 返回 false 时阻止导航', async () => {
    const router = createTestRouter();
    const beforeNavigate = vi.fn(async () => false);
    const wrapper = mountLink(router, { beforeNavigate });
    await wrapper.trigger('click');
    await flushPromises();
    expect(beforeNavigate).toHaveBeenCalled();
    expect(router.currentRoute.value.path).toBe('/');
  });

  it('disabled 时不导航', async () => {
    const router = createTestRouter();
    const wrapper = mountLink(router, { disabled: true });
    await wrapper.trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/');
  });

  it('注入 Location 时 href 也经 Location 打开', async () => {
    const router = createTestRouter();
    const openExternal = vi.fn();
    const wrapper = mountLink(
      router,
      { to: undefined, href: 'https://example.com/docs' },
      { openExternal },
    );
    await wrapper.trigger('click');
    await flushPromises();
    expect(openExternal).toHaveBeenCalledWith(
      expect.stringContaining('https://example.com/docs'),
      '_self',
    );
    expect(router.currentRoute.value.path).toBe('/');
  });

  it('未提供 Location 时使用默认实例处理点击', async () => {
    const wrapper = mount(ULink, {
      props: { href: '#fallback' },
      slots: { default: () => '回退' },
    });
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    wrapper.find('a').element.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(wrapper.emitted('click')).toHaveLength(1);
  });

  it('target=_blank 经 Location 打开解析后的地址', async () => {
    const router = createTestRouter();
    const openExternal = vi.fn();
    const wrapper = mountLink(router, { target: '_blank' }, { openExternal });
    await wrapper.trigger('click');
    await flushPromises();
    expect(openExternal).toHaveBeenCalledWith('/apps', '_blank');
    expect(router.currentRoute.value.path).toBe('/');
  });

  it('custom 模式暴露 href、激活态与 navigate', async () => {
    const router = createTestRouter();
    await router.push('/apps');
    const wrapper = mountLink(
      router,
      { custom: true },
      {
        custom: (slotProps) =>
          h(
            'button',
            {
              class: 'custom-link',
              'data-active': String(slotProps.isActive),
              'data-href': String(slotProps.href),
              onClick: () => void (slotProps.navigate as (event: MouseEvent) => Promise<void>)(),
            },
            '自定义',
          ),
      },
    );
    const button = wrapper.find('.custom-link');
    expect(button.attributes('data-active')).toBe('true');
    expect(button.attributes('data-href')).toBe('/apps');
    await button.trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.path).toBe('/apps');
  });

  it('未提供 Location 时 to 由默认实例解析为相对地址', () => {
    const wrapper = mount(ULink, {
      props: { to: '/apps' },
      slots: { default: () => '回退' },
    });
    expect(wrapper.attributes('href')).toBe('/apps');
  });
});

describe('ULink + Location', () => {
  it('注入的 Location 优先执行导航', async () => {
    const router = createTestRouter();
    const push = vi.fn().mockResolvedValue(true);
    const location = {
      push,
      replace: vi.fn(),
      openExternal: vi.fn(),
      href: () => '/apps',
      current: () => ({ path: '/', query: {} }),
      isActive: () => false,
      onChange: () => () => undefined,
    } as unknown as Location;
    const wrapper = mount(ULink, {
      props: { to: '/apps' },
      global: { plugins: [{ install: (app) => app.provide(LOCATION_KEY, location) }] },
      slots: { default: () => '应用' },
    });
    await wrapper.trigger('click');
    await flushPromises();
    expect(push).toHaveBeenCalledWith('/apps');
    expect(router.currentRoute.value.path).toBe('/');
  });
});
