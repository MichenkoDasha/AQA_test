import { test, expect } from '@playwright/test';
import { MainPage } from '../../scr/pages/main.page';
import { RegisterPage } from '../../scr/pages/register.page';
import { YourFeedPage} from '../../scr/pages/youfeed.page';
import { UserBuilder } from '../../scr/pages/helpers/builders/user.builder';

/*let user = {
email: faker.internet.email(),
password: faker.internet.password(),
username: faker.name.fullName({lastName: 'Bin'}),
}
*/
test('регистрация пользователя2', async ({ page }) => {
  const user = new UserBuilder().withEmail().withPassword().withUsername().build();
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const yourfeed = new YourFeedPage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
//page.waitForEvent(3000);
await expect(yourfeed.getProfileName()).toContainText(user.username);


/*
await gotoUrl(page);
  await page.goto(URL);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill(username);
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page.getByRole('main')).toContainText('Your Feed');
  //todo может быть ассерт из-а длинного имени
  await expect(page.getByRole('navigation')).toContainText(username);*/
});
