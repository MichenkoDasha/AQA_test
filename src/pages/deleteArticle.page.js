export class DeletePage {
    constructor(page) {
        this.page = page;

        this.deleteButton = page.getByRole('button', { name: 'Delete Article' }).first();
        
    }

    async deleteArticle() {
        
        this.page.once('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept();
            await this.deleteButton().click();
            await this.page.waitForTimeout(2000);
  });
        
    }
    async open() {
        await this.page.goto('https://realworld.qa.guru/#/');
}
}

