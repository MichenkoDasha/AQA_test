export class EditPage {
    constructor(page) {
        this.page = page;

        this.editArtButton = page.getByRole('link', { name: 'Edit Article' });
        this.titleInput = page.getByRole('textbox', { name: 'Article Title' });
        this.descriptionInput = page.getByRole('textbox', { name: 'What\'s this article about?' });
        this.bodyInput = page.getByRole('textbox', { name: 'Write your article (in markdown)' });
        this.tagsInput = page.getByRole('textbox', { name: 'Enter tags' });
        this.EditButton = page.getByRole('button', { name: 'Update Article' });

    }

    async editArticle(articleEdit) {
        const { titleEdit, descriptionEdit, bodyEdit, tagsEdit } = articleEdit;

        await this.editArtButton.first().click();
        await this.titleInput.click();
        await this.titleInput.fill(titleEdit);
        await this.descriptionInput.click();
        await this.descriptionInput.fill(descriptionEdit);
        await this.bodyInput.click();
        await this.bodyInput.fill(bodyEdit);
        await this.tagsInput.click();
        await this.tagsInput.fill(tagsEdit);
        await this.EditButton.click();
    }
}