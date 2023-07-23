import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "./agent";
import { BrowserAgentDriver } from "./core";

export class PrxPuppeteerDriverConfig  {
    chromium: {
        wsEndpoint: string,
        args: Array<string>,
        headless: boolean,
        userData: string
    }
    data?: any
    storage?: {
        directory: string,
        files_prefix?: string
    }
}

export class PrxPuppeteerDriver implements BrowserAgentDriver<ChromiumBrowserAgent> {
    agent: ChromiumBrowserAgent;
    config:PrxPuppeteerDriverConfig;
    constructor(c: PrxPuppeteerDriverConfig) { this.config = c}
    closeAgent(): Promise<ChromiumBrowserAgent> {
        throw new Error("Method not implemented.");
    }
    getAgent(): Promise<ChromiumBrowserAgent> {
        return new Promise((resolve, reject) => {
            puppeteer.connect({ browserWSEndpoint: this.config.chromium.wsEndpoint }).then(browser => {
                resolve(new ChromiumBrowserAgent(browser))
            }).catch(e => reject(e))
        })
    }

    loadAgent(): Promise<ChromiumBrowserAgent> {
        return new Promise((resolve, reject) => {
            puppeteer.connect({ browserWSEndpoint: this.config.chromium.wsEndpoint }).then(browser => {
                resolve(new ChromiumBrowserAgent(browser))
            }).catch(e => reject(e))
        })
    }
}


