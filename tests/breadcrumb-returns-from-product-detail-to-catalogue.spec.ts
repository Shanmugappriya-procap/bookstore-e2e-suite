import { test } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
import { ProductPage } from './pages/product.page';
test('breadcrumb returns from product detail to the catalogue', async ({ page }) => { const cat = new CataloguePage(page); const prod = new ProductPage(page); await cat.goto('/'); await prod.openFirstFromCatalogue(); await page.locator('.breadcrumb a', { hasText: 'Home' }).click(); await cat.expectLoaded(); });
