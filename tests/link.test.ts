import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { ULink } from '../src';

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
});
