import { PrxTest } from "@proxtractor/testing";
import { PuppeteerInputAction } from "./input.action";

describe("PuppeteerInputAction", () => {
  let puppeteerInputAction: PuppeteerInputAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    puppeteerInputAction = module.getInjector("axios-delete").resolve<PuppeteerInputAction>();
  });

  it("should be created", () => {
    expect(puppeteerInputAction).toBeTruthy();
  });
});