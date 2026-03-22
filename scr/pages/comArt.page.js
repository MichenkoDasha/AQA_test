export class ComentArtPage {
    constructor(page) {
        this.page = page;
        this.commentName = page.getByRole('main');
    }
    getProfileName(){  
        return this.commentName;
    }
}