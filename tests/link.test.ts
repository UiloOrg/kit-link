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
});
