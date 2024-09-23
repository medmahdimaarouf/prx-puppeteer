import { PrxTest } from "@proxtractor/testing";
import { PuppeteerFocusAction } from "./focus.action";

describe("PuppeteerFocusAction", () => {
  let puppeteerFocusAction: PuppeteerFocusAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    puppeteerFocusAction = module.getInjector("axios-delete").resolve<PuppeteerFocusAction>();
  });

  it("should be created", () => {
    expect(puppeteerFocusAction).toBeTruthy();
  });
});