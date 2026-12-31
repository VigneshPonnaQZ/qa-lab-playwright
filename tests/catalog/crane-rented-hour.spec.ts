import { expect, test } from '@fixtures';
import { RentalsPage } from '@pages/RentalsPage';

test.describe('Rentals', () => {
  test('a crane is rented by the hour', async ({ homePage, page }) => {
    await homePage.header.openCategory('Rentals');
    const rentalsPage = new RentalsPage(page);
    const productPage = await rentalsPage.openRental('Crane');

    await expect(productPage.price2).toHaveText('$153.50');
    await expect(productPage.duration).toContainText('Duration (1 hour(s))');
  });
});
