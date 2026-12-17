import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('link：路由导航、替换、守卫与安全打开', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry', { selector: '#router' });

  const router = page.locator('#router');
  const apps = router.getByRole('link', { name: '应用列表' });
  await apps.click();
  await expect(apps).toHaveAttribute('aria-current', 'page');
  await expect(apps).toHaveClass(/is-active/);
  await expect(apps).toHaveClass(/is-exact-active/);
  await captureStep(page, testInfo, '02-route-active', { selector: '#router' });

  const settings = router.getByRole('link', { name: '设置' });
  await settings.click();
  await expect(settings).toHaveAttribute('aria-current', 'page');
  await expect(settings).toHaveClass(/is-active/);
  await expect(apps).not.toHaveClass(/is-active/);

  const routerFeatures = page.locator('#router-features');
  const custom = routerFeatures.locator('.link-router-features__custom');
  await expect(custom).toContainText('未激活');
  await custom.click();
  await expect(custom).toContainText('未激活');
  expect(new URL(page.url()).hash).toBe('');

  const external = routerFeatures.getByRole('link', { name: '外部链接' });
  await external.click();
  expect(new URL(page.url()).hash).toBe('');

  const replaceLink = routerFeatures.getByRole('link', { name: '首页（replace）' });
  await replaceLink.click();

  const disabled = routerFeatures.locator('.u-link.is-disabled');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await disabled.click();

  const guard = page.locator('#guard');
  const guarded = guard.locator('.u-link').first();
  await expect(guarded).toContainText('阻止');
  await guarded.click();
  await expect(guarded).toContainText('阻止');
  expect(new URL(page.url()).hash).toBe('');

  await captureStep(page, testInfo, '03-guard', { selector: '#guard' });
  expect(errors).toEqual([]);
});
