import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { MainPage } from '../scr/pages/main.page';
import { RegisterPage } from '../scr/pages/register.page';
import { PublishPage } from '../scr/pages/publish.page';
import { DeletePage } from '../scr/pages/deleteArticle.page';

let user = {
    email: faker.internet.email(),
    password: faker.internet.password(),
    username: faker.name.fullName({lastName: 'Bin'}),
}
let article = {
    title: faker.animal.bear() + '-test-' + Math.floor(Math.random() * 1000),
    description: 'о чем-то еще',
    body: 'это тело',
    tags: 'test',
}

test('Удаление статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const delArt = new DeletePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await delArt.deleteArticle();

expect(page.getByText(article.title)).not.toBeVisible;
});