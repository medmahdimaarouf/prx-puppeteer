import { Puppeteer } from "puppeteer";
import { ClickAction, FocusAction, GoBackAction, GoForwardAction, HoverAction, InputAction, NewPageAction, TextAction } from "./actions";
import { PrxPuppeteerModuleConfig } from "./config";
import { CommonModule, PrxDriverModule, PrxModule } from "./core";
import * as puppeteer from "puppeteer";

@PrxModule({
    decalration: [
        TextAction,
        ClickAction,
        HoverAction,
        FocusAction,
        InputAction,
        NewPageAction,
        GoBackAction,
        GoForwardAction,
        GoForwardAction
    ],
    imports: [
        CommonModule
    ],
    exports: [
        TextAction,
        ClickAction,
        HoverAction,
        FocusAction,
        InputAction,
        NewPageAction,
        GoBackAction,
        GoForwardAction,
        GoForwardAction
    ]
})

export class PrxPuppeteerModule extends PrxDriverModule {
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
}

export * from "./actions";
export * from "./agent";
export * from "./driver";

