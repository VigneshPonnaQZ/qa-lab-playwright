import { expect, test } from '@fixtures';

test.describe('Product details', () => {
  test('A product shows its category and its brand', async ({ homePage }) => {
    const productPage = await homePage.openProduct('Combination Pliers');

    await expect(productPage.name).toHaveText('Combination Pliers');
    await expect(productPage.category).toHaveText('Pliers');
    await expect(productPage.brand).toHaveText('ForgeFlex Tools');
  });
});
