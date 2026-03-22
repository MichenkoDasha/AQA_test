export class FavoritePage {
    constructor(page) {
        this.page = page;

        this.allFeedButton = page.getByRole('button', { name: 'Global Feed' }).first();
        this.articleLink = page.locator('h1').first();
        this.favoriteButton = page.getByRole('button', { name: 'Favorite' }).first();
    }

    async favoriteArticle() {

        await this.allFeedButton.click();
        await this.articleLink.click();
    }

    async clickFavoritButton() {
        await this.favoriteButton.click();
    }
}