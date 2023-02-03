import { Driver, CommonModule } from "./core";
import { TextAction, ClickAction, HoverAction, FocusAction, InputAction, NewPageAction, GoBackAction, GoForwardAction } from "./actions";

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
export class PrxPuppeteerDriver {

}