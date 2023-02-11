import { Driver, CommonModule, BrowserDriver, BrowserAgent, Module, PrxModule } from "./core";
import { TextAction, ClickAction, HoverAction, FocusAction, InputAction, NewPageAction, GoBackAction, GoForwardAction } from "./actions";
import { PuppeteerChromiumAgent } from "./agent";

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

export class PrxPuppeteerModule {

}

export * from "./actions";
export * from "./agent";
export * from "./driver";