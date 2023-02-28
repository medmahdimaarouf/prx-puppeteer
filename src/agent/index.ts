import { BrowserAgent } from "../../core";
import { Browser, Page } from "puppeteer";


export class ChromiumBrowserAgent extends BrowserAgent {

    private browser: Browser;
    private currentPageIndex: number = 0;
    constructor(browser: Browser) {
        super()
    }
    getNewPage<Page>(): Promise<Page> {
        return new Promise((resolve, reject) => {
            this.browser.newPage().then(async page => {
                this.currentPageIndex = (await this.getPages()).length + 1;
                resolve(page as any);
            }).catch(e => reject(e));
        })
    }

    getPages<Page>(): Promise<Page[]> {
        return new Promise((resolve, reject) => {
            this.browser.pages().then(pages => {
                resolve(pages as any);
            }).catch(e => reject(e));
        })
    }
    getPage<Page>(index: number): Promise<Page> {
        return new Promise((resolve: (page: Page) => void, reject) => {
            this.browser.pages().then(pages => {
                if (index < pages.length && index >= 0) {
                    this.currentPageIndex = index;
                    resolve(pages[index] as any)
                }
                else throw new Error(`Enable to load page by index ${index}`);
            }).catch(e => reject(e));
        })
    }

    getCurrentPage<Page>(): Promise<Page> {
        return this.getPage(this.currentPageIndex);
    }

    async close() {
        await this.browser.close();
    }
}