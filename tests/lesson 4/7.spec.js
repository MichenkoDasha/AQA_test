import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { MainPage } from '../scr/pages/main.page';
import { RegisterPage } from '../scr/pages/register.page';
import { PublishPage } from '../scr/pages/publish.page';
import { ArticlesPage } from '../scr/pages/articles.page';
import { EditPage } from '../scr/pages/editArticles.page';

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
let articleEdit = {
    titleEdit: faker.animal.bird() + '-test-' + Math.floor(Math.random() * 1000),
    descriptionEdit: 'новый текст',
    bodyEdit: 'это новое тело',
    tagsEdit: 'test',
}

test('Изменение статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const articleName = new ArticlesPage(page);
const editArticles = new EditPage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await editArticles.editArticle(articleEdit);

await expect(articleName.getArticlesTitle()).toContainText(articleEdit.titleEdit);
});