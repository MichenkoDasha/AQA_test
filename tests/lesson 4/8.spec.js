import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { MainPage } from '../scr/pages/main.page';
import { RegisterPage } from '../scr/pages/register.page';
import {CommentPage} from '../scr/pages/commentArticle.page';

let user = {
  email: faker.internet.email(),
  password: faker.internet.password(),
  username: faker.name.fullName({lastName: 'Bin'}),
}
let commentArt = {
  comment: faker.word.verb(),
}

test('Комментирование статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const commentArticle = new CommentPage(page);
const commentPage = new CommentPage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await commentArticle.addComment(commentArt);

await expect(page.getByText(commentArt.comment)).toBeVisible({ timeout: 10000 });
});