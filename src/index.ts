import * as puppeteer from "puppeteer";
import { ClickAction, FocusAction, GoBackAction, GoForwardAction, HoverAction, InputAction, NewPageAction, TextAction } from "./actions";
import { ChromiumBrowserAgent } from "./agent";
import { PrxPuppeteerDriverConfig } from "./config";
import { BrowserAgentDriver, ConfiguredDriver, PrxDriver } from "./core";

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

/*

private agent: puppeteer.Browser;
    bootstrap(): Promise<any> {
        return new Promise((resolve, reject) => {
            puppeteer.connect({
                browserWSEndpoint: this.puppeteerAgentOptions?.wsEndPoint
            }).then(res => {
                resolve(res)
            }).catch(error => reject(error))
        })
    }

    puppeteerAgentOptions?: {
        wsEndPoint: string,
        args: Array<string>,
    };
    private constructor(chromium: { wsEndPoint: string, args: Array<string> }) {
        super();
        this.puppeteerAgentOptions = chromium;
    }
    private static instance: PrxPuppeteerModule;
    static forRoot = (config: PrxPuppeteerModuleConfig): PrxPuppeteerModule => {
        if (PrxPuppeteerModule.instance) throw new Error('PrxPuppeteerModule called for root twice')
        else PrxPuppeteerModule.instance = new PrxPuppeteerModule({ wsEndPoint: config.chromium.wsEndpoint, args: config.chromium.args });
        return PrxPuppeteerModule.instance;
    }

    static forChild = (config: PrxPuppeteerModuleConfig): PrxPuppeteerModule => {
        return new PrxPuppeteerModule({ wsEndPoint: config.chromium.wsEndpoint, args: config.chromium.args });
    }
    */

