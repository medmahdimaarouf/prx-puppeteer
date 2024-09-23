import { PrxTest } from "@proxtractor/testing";
import { PuppeteerNewPageAction } from "./new-page.action";

describe("PuppeteerNewPageAction", () => {
  let puppeteerNewPageAction: PuppeteerNewPageAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    puppeteerNewPageAction = module.getInjector("axios-delete").resolve<PuppeteerNewPageAction>();
  });

  it("should be created", () => {
    expect(puppeteerNewPageAction).toBeTruthy();
  });
});