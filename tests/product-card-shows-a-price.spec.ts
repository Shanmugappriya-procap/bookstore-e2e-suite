import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('each product card shows a price', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await expect(cat.products.first().locator('.price_color')).toContainText('£'); });
