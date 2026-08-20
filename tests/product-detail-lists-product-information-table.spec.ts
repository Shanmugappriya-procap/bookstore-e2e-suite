import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';
import { ProductPage } from './pages/product.page';
test('product detail lists the product information table', async ({ page }) => { const cat = new CataloguePage(page); const prod = new ProductPage(page); await cat.goto('/'); await prod.openFirstFromCatalogue(); expect(await prod.productTable.count()).toBeGreaterThan(3); });
