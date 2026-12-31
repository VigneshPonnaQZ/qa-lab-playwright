import { expect, test } from '@fixtures';

test.describe('Home filters', () => {
  test('taking one category filter away keeps the other', async ({ homePage }) => {
    await expect(homePage.heading2('Combination Pliers')).toHaveText('Combination Pliers');

    await homePage.filters.filterByCategory('Hammer');
    await expect(homePage.image('Combination Pliers')).toBeHidden();

    await homePage.filters.filterByCategory('Screwdriver');
    await expect(homePage.heading2('Phillips Screwdriver')).toHaveText('Phillips Screwdriver');

    await homePage.filters.unfilterByCategory('Hammer');
    await expect(homePage.image('Thor Hammer')).toBeHidden();
    await expect(homePage.heading2('Phillips Screwdriver')).toHaveText('Phillips Screwdriver');
  });
});
