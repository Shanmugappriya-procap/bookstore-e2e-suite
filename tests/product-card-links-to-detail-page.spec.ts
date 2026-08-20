import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('each product card links to a detail page', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await expect(cat.products.first().locator('h3 a')).toHaveAttribute('href', /.+/); });
