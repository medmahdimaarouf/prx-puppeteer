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
export class PuppeteerDriver extends ConfiguredDriver<PrxPuppeteerDriverConfig> implements BrowserAgentDriver<ChromiumBrowserAgent> {
    agent: ChromiumBrowserAgent;
    constructor(c: PrxPuppeteerDriverConfig) { super(c) }
    getAgent(): Promise<ChromiumBrowserAgent> {
        return new Promise((resolve, reject) => {
            puppeteer.connect({ browserWSEndpoint: this.conig.chromium.wsEndpoint }).then(browser => {
                resolve(new ChromiumBrowserAgent(browser))
            }).catch(e => reject(e))
        })
    }

    loadAgent(): Promise<ChromiumBrowserAgent> {
        return new Promise((resolve, reject) => {
            puppeteer.connect({ browserWSEndpoint: this.conig.chromium.wsEndpoint }).then(browser => {
                resolve(new ChromiumBrowserAgent(browser))
            }).catch(e => reject(e))
        })
    }
    closeAgent(): void {
        throw new Error("Method not implemented.");
    }
}

export * from "./actions";
export * from "./agent";