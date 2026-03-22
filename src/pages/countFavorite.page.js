export class FavoriteArt {
    constructor(page) {
        this.page = page;
    }
    getCountArt(){  
        const counterEl = this.page.locator('.counter >> nth=1');
        const counterText = counterEl.innerText().toString();
        return parseInt(counterText.split(' ')[2]);
    }
}