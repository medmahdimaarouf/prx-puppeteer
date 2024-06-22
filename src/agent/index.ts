import puppeteer, { Browser, ConnectOptions, Page } from "puppeteer";
import { PrxInjectable } from "@proxtractor/common";

@PrxInjectable({
  providIn: "root",
})
export class ChromiumBrowserAgent {
  browser: Browser;

  connect(options: ConnectOptions): Promise<unknown> {
    return new Promise((resolve, reject) => {
      puppeteer
        .connect(options)
        .then((browser) => (this.browser = browser))
        .catch((e) => reject(e));
    });
  }

  newPage<Page>(): Promise<Page> {
    return new Promise((resolve, reject) => {
      this.browser
        .newPage()
        .then((page) => {
          resolve(page as any);
        })
        .catch((e) => reject(e));
    });
  }

  getPages<Page>(): Promise<Page[]> {
    return new Promise((resolve, reject) => {
      this.browser
        .pages()
        .then((pages) => {
          resolve(pages as any);
        })
        .catch((e) => reject(e));
    });
  }
  getPage<Page>(index: number): Promise<Page> {
    return new Promise((resolve: (page: Page) => void, reject) => {
      this.browser
        .pages()
        .then((pages) => {
          if (index < pages.length && index >= 0) resolve(pages[index] as any);
          else throw new Error(`Enable to load page by index ${index}`);
        })
        .catch((e) => reject(e));
    });
  }
  async close() {
    await this.browser.close();
  }
}
