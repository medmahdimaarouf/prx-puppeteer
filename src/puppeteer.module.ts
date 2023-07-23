import {
  ClickAction,
  FocusAction,
  GoBackAction,
  GoForwardAction,
  HoverAction,
  InputAction,
  NewPageAction,
  PuppeteerAction,
  TextAction,
} from "./actions";
import { ModuleWithProvider, PrxModule } from "./core";
import { PrxPuppeteerDriver, PrxPuppeteerDriverConfig } from "./puppeteer.driver";

@PrxModule({
  decalration: [
    ClickAction,
    FocusAction,
    GoBackAction,
    GoForwardAction,
    HoverAction,
    InputAction,
    NewPageAction,
    PuppeteerAction,
    TextAction,
  ],
  imports: [],
  exports: [
    ClickAction,
    FocusAction,
    GoBackAction,
    GoForwardAction,
    HoverAction,
    InputAction,
    NewPageAction,
    PuppeteerAction,
    TextAction,
  ],
  providers:[
    PrxPuppeteerDriver
  ]
})
export class PrxPuppeteerModule {
    static forRoot(options:PrxPuppeteerDriverConfig):ModuleWithProvider<PrxPuppeteerModule>{
        return {
            module:PrxPuppeteerModule,
            providers:[
                {
                    provider: PrxPuppeteerDriverConfig,
                    useValue:options
                }
            ]
        }
    }

    static forChild(options:PrxPuppeteerDriverConfig):ModuleWithProvider<PrxPuppeteerModule>{
        return {
            module:PrxPuppeteerModule,
            providers:[
                {
                    provider: PrxPuppeteerDriverConfig,
                    useValue:options
                }
            ]
        }
    }
}
