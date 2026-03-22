import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { MainPage } from '../scr/pages/main.page';
import { RegisterPage } from '../scr/pages/register.page';
import { PublishPage } from '../scr/pages/publish.page';
import { ArticlesPage } from '../scr/pages/articles.page';

let user = {
    email: faker.internet.email(),
    password: faker.internet.password(),
    username: faker.name.fullName({lastName: 'Bin'}),
}
let article = {
    title: faker.animal.bear(),
    description: 'о чем-то еще',
    body: 'это тело',
    tags: 'test',
}


test('Публикация статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const articleName = new ArticlesPage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);

await expect(articleName.getArticlesTitle()).toContainText(article.title);
});