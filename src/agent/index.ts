import { BrowserAgent } from "../core";
import { Page, Browser } from "puppeteer";

export class PuppeteerChromiumAgent extends BrowserAgent {
    browser: Browser;

    getPages<Page>(): Promise<Page[]> {
        return this.browser.pages().then();
    }
    getPage<Page>(index: number): Promise<Page> {
        return this.browser.pages()[index];
    }
    close(): void {
        this.browser.close();
    }


}