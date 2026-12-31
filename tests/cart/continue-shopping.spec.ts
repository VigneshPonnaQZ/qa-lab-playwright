import { expect, test } from '@fixtures';

test.describe('Cart', () => {
  test('the cart keeps its items after continuing shopping', async ({ homePage }) => {
    const clawHammer = await homePage.openProduct('Claw Hammer');
    await clawHammer.increaseQuantity();
    await expect(clawHammer.quantity).toHaveValue("2");
    await clawHammer.addToCart();
    await expect(homePage.header.cartLink).toHaveText("2");
    const firstCart = await clawHammer.openCart();
    await expect(firstCart.cart.table.clawHammerLineTotal).toHaveText("$22.96");
    await firstCart.cart.continueShopping();
    const combinationPliers = await homePage.openProduct('Combination Pliers');
    await combinationPliers.addToCart();
    await expect(firstCart.header.cartLink).toHaveText("3");
    const secondCart = await combinationPliers.openCart();
    await expect(secondCart.cart.table.total).toHaveText("$37.11");
    await expect(secondCart.cart.table.quantity('Claw Hammer')).toHaveValue("2");
  });
});
