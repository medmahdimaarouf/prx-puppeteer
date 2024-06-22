import { CommonModule, DynamicModule, PrxModule, Inject, InitializableModule } from "@proxtractor/common";
import { ClickAction, FocusAction, GoBackAction, GoForwardAction, HoverAction, InputAction, NewPageAction, TextAction } from "./actions";
import { ChromiumBrowserAgent } from "./agent";
import { PRX_DRIVER_CONFIG_TOKEN, PrxPuppeteerModuleConfig } from "./config";

@PrxModule({
  decalration: [ClickAction, FocusAction, GoBackAction, GoForwardAction, HoverAction, InputAction, NewPageAction, TextAction],
  imports: [CommonModule],
  exports: [ClickAction, FocusAction, GoBackAction, GoForwardAction, HoverAction, InputAction, NewPageAction, TextAction],
  providers: [ChromiumBrowserAgent],
})
export class PrxPuppeteerDriverModule implements InitializableModule {
  static configure(options: PrxPuppeteerModuleConfig): DynamicModule {
    return {
      module: PrxPuppeteerDriverModule,
      providers: [
        {
          provide: PRX_DRIVER_CONFIG_TOKEN,
          useValue: options,
        },
      ],
    };
  }

  init(@Inject(PRX_DRIVER_CONFIG_TOKEN) config: PrxPuppeteerModuleConfig, agent: ChromiumBrowserAgent): Promise<unknown> {
    return agent.connect(config.chromium);
  }
}
