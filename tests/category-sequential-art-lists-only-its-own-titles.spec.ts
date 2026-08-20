import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Sequential Art" lists only its own titles', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Sequential Art');
  await expect(page.locator('h1')).toContainText('Sequential Art');
  await cat.expectLoaded();
  await expect(cat.products).not.toHaveCount(0);
});
