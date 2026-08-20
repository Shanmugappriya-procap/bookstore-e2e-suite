import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
import { ProductPage } from './pages/product.page';
test('product detail shows stock availability', async ({ page }) => { const cat = new CataloguePage(page); const prod = new ProductPage(page); await cat.goto('/'); await prod.openFirstFromCatalogue(); await prod.expectLoaded(); await expect(prod.availability).toBeVisible(); });
