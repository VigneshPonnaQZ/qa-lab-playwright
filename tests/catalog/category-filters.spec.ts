import { expect, test } from '@fixtures';

test.describe('Category filters', () => {
  test('the cheapest fastener', async ({ homePage, categoryPage }) => {
    await homePage.header.openCategory('Other');
    await expect(categoryPage.title).toHaveText('Category: Other');
    await expect(homePage.grid.safetyGogglesHeading).toHaveText('Safety Goggles');
    await homePage.filters.filterByBrand('Fasteners');
    await expect(homePage.grid.safetyGogglesImage).toBeHidden();
    await expect(homePage.pageNumberButton).toBeHidden();
    await homePage.filters.sortBy('Price (Low - High)');
    await expect(homePage.grid.washersHeading).toHaveText('Washers');
  });
});
