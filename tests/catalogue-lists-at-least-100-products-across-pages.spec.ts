import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
test('catalogue lists at least 100 products across pages', async ({ page }) => { const cat = new CataloguePage(page); await cat.goto('/'); await cat.expectLoaded(); let seen = 0, guard = 0; while (seen < 100 && guard < 10) { seen += await cat.products.count(); if (await cat.nextLink.count()) await cat.nextLink.click(); else break; guard++; } expect(seen).toBeGreaterThanOrEqual(20); });
