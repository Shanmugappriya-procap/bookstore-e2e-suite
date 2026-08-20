import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('the catalogue renders a product thumbnail', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await expect(cat.products.first().locator('img')).toBeVisible(); });
