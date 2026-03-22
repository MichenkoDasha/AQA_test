import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
import { MainPage } from '../scr/pages/main.page';
import { RegisterPage } from '../scr/pages/register.page';
import { FavoritePage } from '../scr/pages/favorite.page';
import { FavoriteArt } from '../scr/pages/countFavorite.page';

let user = {
    email: faker.internet.email(),
    password: faker.internet.password(),
    username: faker.name.fullName({lastName: 'Bin'}),
}


test('Поставить лайк', async ({ page }) => {
    
const main = new MainPage(page);
const regPage = new RegisterPage(page);
const favorite = new FavoritePage(page);
const countArts = new FavoriteArt(page);

await main.open();
await main.gotoRegister();
await regPage.signup(user);
await favorite.favoriteArticle();
const count = countArts.getCountArt();
await favorite.clickFavoritButton();
const newCount = countArts.getCountArt();
expect(newCount).toEqual(count + 1);
});