import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';

const URL = 'https://realworld.qa.guru/';

let email = faker.internet.email();
let password = faker.internet.password();
let username = faker.name.fullName({lastName: 'Bin'});

let user = {
    email: faker.internet.email(),
    password: faker.internet.password(),
    username: faker.name.fullName({lastName: 'Bin'})
}

/*массив
let products = ['помидор', 'яйца', 'колбаска', 'огурец', 'зелень без кинзы', 'квас', 'квас' ];
products[0];
products[2];
products[99];
*/



async function gotoUrl (page){
    await page.goto(URL);
    return page;
    }


test('регистрация пользователя', async ({ page }) => {
    
   function getInvalidUsername (username){
    const invalidUsername = ' ' + username;
    return invalidUsername;
    }

    
await gotoUrl(page);


  await page.goto(URL);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill(user.username);
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(user.email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(user.password);
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page.getByRole('main')).toContainText('Your Feed');
  //todo может быть ассерт из-а длинного имени
  await expect(page.getByRole('navigation')).toContainText(user.username);
});
test('повторная регистрация пользователя', async ({ page }) => {
    

  await page.goto(URL);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill(user.username);
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(user.email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(user.password);
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page.getByRole('main')).toContainText('Your Feed');
  //todo может быть ассерт из-а длинного имени
  await expect(page.getByRole('navigation')).toContainText(user.username);
});

