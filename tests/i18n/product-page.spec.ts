import { expect, test } from '@fixtures';

test.describe('Product page in German', () => {
  test('the product page is in German', async ({ homePage }) => {
    await homePage.header.language.switchTo('de');
    await expect(homePage.header.kontaktLink).toHaveText('Kontakt');
    const productPage = await homePage.openProduct('Combination Pliers');
    await expect(productPage.addToCartButton2).toHaveText('Zum Einkaufswagen hinzufügen');
    await expect(productPage.specificationsHeading).toHaveText('Spezifikationen');
  });
});
