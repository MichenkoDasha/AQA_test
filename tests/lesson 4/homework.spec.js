import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { RegisterPage } from '../../src/pages/register.page';
import { PublishPage } from '../../src/pages/publish.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { ArticlePage } from '../../src/pages/allArticle.page';
import {MainPage} from '../../src/pages/main.page';
import { HomePage } from '../../src/pages/home.page';
import { ProfilePage } from '../../src/profile.page';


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

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await commentArticle.addComment(commentArt);

await expect(commentArticle.commentText).toBeVisible(commentArt.comment);

});

test('Поставить лайк', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const goToHome = new ArticlePage(page);
const favorite = new HomePage(page);
const countArts = new ArticlePage(page);


await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await goToHome.clickHome();
await favorite.clickArticle(article.title);
const count = await countArts.getCountArt();
await favorite.clickFavoritButton();
const newCount = await countArts.getCountArt();
expect(newCount).toEqual(count + 1);
});

test('Удаление статьи', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const publish = new PublishPage(page);
const articleName = new ArticlesPage(page);
const delArt = new ArticlePage(page);
const goToProfile = new ProfilePage(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await publish.publishArticle(article);
await expect(articleName.getArticlesTitle()).toContainText(article.title);

await delArt.deleteArticle();
await goToProfile.clickProfile();
await expect(articleName.getArticlesTitle()).not.toContainText(article.title);

});
