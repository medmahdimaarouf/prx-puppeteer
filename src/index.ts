import { Driver, CommonModule, BrowserDriver, BrowserAgent } from "./core";
import { TextAction, ClickAction, HoverAction, FocusAction, InputAction, NewPageAction, GoBackAction, GoForwardAction } from "./actions";
import { PuppeteerChromiumAgent } from "./agent";

@Driver({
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
export class PrxPuppeteerDriver extends BrowserDriver<PuppeteerChromiumAgent>{
    getAgent(): PuppeteerChromiumAgent {
        throw new Error("Method not implemented.");
    }
    closeAgent(): void {
        throw new Error("Method not implemented.");
    }

}