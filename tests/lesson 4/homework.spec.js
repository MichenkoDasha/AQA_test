import { test, expect } from '@playwright/test';

//import { PublishPage } from '../../src/pages/publish.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { ArticlePage } from '../../src/pages/allArticle.page';
import { HomePage } from '../../src/pages/home.page';
import { ProfilePage } from '../../src/profile.page';

import { App } from '../../src/pages/app.page';
import { UserBuilder, ArticleBuilder, EditArticleBuilder } from '../../src/helpers/builders/index';

const user = new UserBuilder().withEmail().withPassword().withUsername().build();
const article = new ArticleBuilder().withTitle().withDescription().withBody().withtags().build();
const articleEdit = new EditArticleBuilder().withTitleEdit().withDescriptionEdit().withBodyEdit().withtagsEdit().build();
let commentArt = {
  comment: "Комментарий для статьи",
}

test('Публикация статьи', async ({ page }) => {
const app = new App(page);
await app.main.open();



await app.main.open();
await app.main.gotoRegister();
await app.regPage.signup(user);
await app.publish.publishArticle(article);

await expect(app.articleName.getArticlesTitle()).toContainText(article.title);
});

test('Изменение статьи', async ({ page }) => {
const app = new App(page);
await app.main.open();


const articleName = new ArticlePage(page);

await app.main.open();
await app.main.gotoRegister();
await app.regPage.signup(user);
await app.publish.publishArticle(article);
await app.editArticles.editArticle(articleEdit);

await expect(articleName.getArticlesTitle()).toContainText(articleEdit.titleEdit);
});

test('Комментирование статьи', async ({ page }) => {
const app = new App(page);
await app.main.open();

const commentArticle = new ArticlePage(page);


await app.main.open();
await app.main.gotoRegister();
await app.regPage.signup(user);
await app.publish.publishArticle(article);
await commentArticle.addComment(commentArt);

await expect(commentArticle.commentText).toBeVisible(commentArt.comment);

});

test('Поставить лайк', async ({ page }) => {
const app = new App(page);
await app.main.open();

const goToHome = new ArticlePage(page);
const favorite = new HomePage(page);
const countArts = new ArticlePage(page);


await app.main.open();
await app.main.gotoRegister();
await app.regPage.signup(user);
await app.publish.publishArticle(article);
await goToHome.clickHome();
await favorite.clickArticle(article.title);
const count = await countArts.getCountArt();
await favorite.clickFavoritButton();
const newCount = await countArts.getCountArt();
expect(newCount).toEqual(count + 1);
});

test('Удаление статьи', async ({ page }) => {
const app = new App(page);
await app.main.open();

const articleName = new ArticlesPage(page);
const delArt = new ArticlePage(page);
const goToProfile = new ProfilePage(page);

await app.main.open();
await app.main.gotoRegister();
await app.regPage.signup(user);
await app.publish.publishArticle(article);
await expect(app.articleName.getArticlesTitle()).toContainText(article.title);

await delArt.deleteArticle();
await goToProfile.clickProfile();
await expect(articleName.getArticlesTitle()).not.toContainText(article.title);

});