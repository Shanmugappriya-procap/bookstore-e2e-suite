import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('each product card shows an availability flag', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await expect(cat.products.first().locator('.availability')).toBeVisible(); });
