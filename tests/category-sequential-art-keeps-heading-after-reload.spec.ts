import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

test('category "Sequential Art" keeps its heading after a reload', async ({ page }) => {
  const cat = new CataloguePage(page);
  await cat.goto('/');
  await cat.openCategory('Sequential Art');
  const url = page.url();
  await page.reload();
  await expect(page).toHaveURL(url);
  await expect(page.locator('h1')).toContainText('Sequential Art');
});
