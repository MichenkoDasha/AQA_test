import { test, expect } from '@playwright/test';

test('Поиск ролевых селекторов', async ({ page }) => {
  await page.goto('file:///home/dasha/Documents/GURU/burger-order.html');
  await page.getByRole('textbox', { name: 'Имя клиента' }).fill('NewName');
  await page.getByRole('combobox', { name: 'Тип бургера:' }).selectOption('cheeseburger');
  await page.getByRole('radio', { name: 'Большой' }).click();
  await page.getByRole('checkbox', { name: 'Горчица' }).click();
  // todo await page.getByRole('slider', { name: 'Да' }).click();
 await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('radio', { name: 'Картой онлайн' }).click();
  await page.getByRole('button', { name: 'Заказать бургер' }).click();
  await expect(page.getByRole('heading', {name: '✅ Заказ принят!'})).toBeVisible();
  //todo await expect(page.getByRole('paragraph')).toContainText('Спасибо за заказ, 111!');
});

test('Поиск селекторов по классу', async ({ page }) => {
  await page.goto('file:///home/dasha/Documents/GURU/burger-order.html');
await page.locator('#customerName').fill('111');
await page.locator('#burgerType').selectOption('cheeseburger');
await page.locator('.radio-group').filter({hasText: 'Большой'}).click();
await page.locator('.checkbox-group').filter({hasText: 'Горчица'}).click();
await page.locator('.switch-label').click();
await page.locator('.counter-increase').click();
await page.locator('.radio-group').filter({hasText: 'Картой онлайн'}).click();
await page.locator('.checkbox-group').first().click();

  //todo 
await expect(page.getByRole('paragraph')).toContainText('Спасибо за заказ, 111!');
});

test('Поиск селекторов по ID', async ({ page }) => {
    await page.goto('file:///home/dasha/Documents/GURU/burger-order.html');
    await page.locator('#customerName').fill('Sniper');
    await page.locator('#burgerType').selectOption('cheeseburger');
    await page.locator('#quantity').fill('2');
    await page.getByRole('button', { name: 'Заказать бургер' }).click();

// todo
    await expect(page.getByRole('heading', { name: ' Заказ принят!'})).toBeVisible();
  });

  test('Поиск селекторов по ID', async ({ page }) => {
    await page.goto('file:///home/dasha/Documents/GURU/burger-order.html');
    await page.locator('#customerName').fill('Sniper');
    await page.locator('#burgerType').selectOption('cheeseburger');
    await page.locator('#quantity').fill('2');
    await page.getByRole('button', { name: 'Заказать бургер' }).click();

// todo
    await expect(page.getByRole('heading', { name: ' Заказ принят!'})).toBeVisible();
  });