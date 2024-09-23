import { CommonModule, InitializableModule, Inject, ModuleWithProviders, PrxModule } from "@proxtractor/common";
import { ChromiumBrowserAgent } from "./agent";
import { PRX_DRIVER_CONFIG_TOKEN, PrxPuppeteerModuleConfig } from "./config";
import { PuppeteerClickAction } from "./actions/click.action/click.actions";
import { PuppeteerFocusAction } from "./actions/focus.action/focus.action";
import { PuppeteerGoBackAction } from "./actions/go-back.action/go-back.action";
import { PuppeteerGoForwardAction } from "./actions/go-froward.action/go-forward.action";
import { PuppeteerHoverAction } from "./actions/hover.action/hover.action";
import { PuppeteerInputAction } from "./actions/input.action/input.action";
import { PuppeteerNewPageAction } from "./actions/new-page.action/new-page.action";

@PrxModule({
  decalration: [PuppeteerClickAction, PuppeteerFocusAction, PuppeteerGoBackAction, PuppeteerGoForwardAction, PuppeteerHoverAction, PuppeteerInputAction, PuppeteerNewPageAction],
  imports: [CommonModule],
  exports: [PuppeteerClickAction, PuppeteerFocusAction, PuppeteerGoBackAction, PuppeteerGoForwardAction, PuppeteerHoverAction, PuppeteerInputAction, PuppeteerNewPageAction],
  providers: [ChromiumBrowserAgent],
})
export class PrxPuppeteerDriverModule implements InitializableModule {
  static configure(options: PrxPuppeteerModuleConfig): ModuleWithProviders {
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
