import { PrxTest } from "@proxtractor/testing";
import { PuppeteerHoverAction } from "./hover.action";

describe("PuppeteerClickAction", () => {
  let puppeteerHoverAction: PuppeteerHoverAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    puppeteerHoverAction = module.getInjector("axios-delete").resolve<PuppeteerHoverAction>();
  });

  it("should be created", () => {
    expect(puppeteerHoverAction).toBeTruthy();
  });
});