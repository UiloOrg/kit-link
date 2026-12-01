import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('link：链接、下划线模式、禁用与路由行为', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  const basicLink = basic.getByRole('link', { name: '打开示例站点' });
  await expect(basicLink).toHaveAttribute('href', 'https://example.com');
  await expect(basicLink).toHaveAttribute('target', '_blank');
  await expect(basicLink).toHaveAttribute('rel', /noopener/);
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  await expect(features.locator('.u-link')).toHaveCount(11);
  await expect(features.getByRole('link', { name: '成功' })).toHaveClass(/u-link--success/);
  await expect(features.getByRole('link', { name: '警告' })).toHaveClass(/u-link--warning/);
  await expect(features.getByRole('link', { name: '信息' })).toHaveClass(/u-link--info/);
  await expect(features.getByRole('link', { name: '危险' })).toHaveClass(/u-link--danger/);
  await expect(features.getByRole('link', { name: '始终' })).toHaveClass(/is-underline/);
  await expect(features.getByRole('link', { name: '悬停' })).not.toHaveClass(/is-underline/);
  await expect(features.getByRole('link', { name: '从不' })).toHaveClass(/is-underline-never/);
  const disabled = features.locator('.u-link.is-disabled');
  await expect(disabled).toHaveText('禁用链接');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(disabled).not.toHaveAttribute('href');
  await captureStep(page, testInfo, '02-features');

  const router = page.locator('#router');
  await expect(router.getByRole('link', { name: '应用列表' })).toHaveAttribute('href', '/apps');
  await expect(router.getByRole('link', { name: '设置' })).toHaveAttribute('href', '/settings');
  await captureStep(page, testInfo, '03-router');

  const guard = page.locator('#guard');
  await expect(guard.locator('.u-link')).toHaveCount(3);
  await expect(guard.locator('.u-link.is-disabled')).not.toHaveAttribute('href');
  await captureStep(page, testInfo, '04-guard');

  const routerFeatures = page.locator('#router-features');
  await expect(routerFeatures.locator('.u-link')).toHaveCount(3);
  await expect(routerFeatures.getByRole('link', { name: '首页（replace）' })).toHaveAttribute(
    'href',
    '/',
  );
  await expect(routerFeatures.getByRole('link', { name: '外部链接' })).toHaveAttribute(
    'target',
    '_blank',
  );
  await expect(routerFeatures.locator('.u-link.is-disabled')).not.toHaveAttribute('href');
  await expect(routerFeatures.getByRole('link', { name: /自定义渲染/ })).toHaveCount(1);
  await captureStep(page, testInfo, '05-router-features');

  expect(errors).toEqual([]);
});
