import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { RegisterPage } from '../../src/pages/register.page';
import { PublishPage } from '../../src/pages/publish.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { ArticlePage } from '../../src/pages/allArticle.page';
import {MainPage} from '../../src/pages/main.page';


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

let commentArt = {
  comment: faker.word.verb(),
}

test('Публикация статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const articleName = new ArticlesPage(page);
const editArticles = new ArticlePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);

await expect(articleName.getArticlesTitle()).toContainText(article.title);
});

test('Изменение статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const articleName = new ArticlePage(page);
const editArticles = new ArticlePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await editArticles.editArticle(articleEdit);

await expect(articleName.getArticlesTitle()).toContainText(articleEdit.titleEdit);
});

test('Комментирование статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const commentArticle = new ArticlePage(page);
const commentPage = new ArticlePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await commentArticle.addComment(commentArt);

await expect(page.getByText(commentArt.comment)).toBeVisible({ timeout: 10000 });
});

test('Поставить лайк', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const favorite = new ArticlePage(page);
const countArts = new ArticlePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await favorite.favoriteArticle();
const count = await countArts.getCountArt();
await favorite.clickFavoritButton();
const newCount = await countArts.getCountArt();
expect(newCount).toEqual(count + 1);
});

test('Удаление статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const delArt = new ArticlePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await expect(page.getByText(article.title)).toBeVisible();

await delArt.deleteArticle();
await expect(page.getByText(article.title)).not.toBeVisible();
});