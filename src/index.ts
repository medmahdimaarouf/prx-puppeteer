import * as puppeteer from "puppeteer";
import { ClickAction, FocusAction, GoBackAction, GoForwardAction, HoverAction, InputAction, NewPageAction, TextAction } from "./actions";
import { ChromiumBrowserAgent } from "./agent";
import { PrxPuppeteerDriverConfig } from "./config";
import { BrowserAgentDriver, ConfiguredDriver, PrxDriver } from "../core";

@PrxDriver({
    actions: [
        TextAction,
        ClickAction,
        HoverAction,
        FocusAction,
        InputAction,
        NewPageAction,
        GoBackAction,
        GoForwardAction,
    ],
    agent: ChromiumBrowserAgent
})
export class PuppeteerDriver implements BrowserAgentDriver<ChromiumBrowserAgent> {
    config: PrxPuppeteerDriverConfig;
    agent: ChromiumBrowserAgent;
    //static rootInstance:PuppeteerDriver | null;
    private constructor(c: PrxPuppeteerDriverConfig) { }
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

    closeAgent(): void {
        throw new Error("Method not implemented.");
    }

    static forRoot(c: PrxPuppeteerDriverConfig): PuppeteerDriver {
        return new PuppeteerDriver(c);
    }

    static forChild(c: PrxPuppeteerDriverConfig): PuppeteerDriver {
        return new PuppeteerDriver(c);
    }
}

export * from "./actions";
export * from "./agent";