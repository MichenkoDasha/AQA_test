export class CommentPage {
    constructor(page) {
        this.page = page;

        this.allfeedButton = page.getByRole('button', { name: 'Global Feed' });
        this.articleLink = page.locator('h1').first();
        this.commentInput = page.getByRole('textbox', { name: 'Write a comment...' });
        this.commentButton = page.getByRole('button', { name: 'Post Comment' });
        
    }

    async addComment(commentArt) {
        const { comment } = commentArt;

        await this.allfeedButton.click();
        await this.articleLink.click();
        await this.commentInput.click();
        await this.commentInput.fill(comment);
        await this.commentButton.click();
    }
}
