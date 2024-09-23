import { PrxTest } from "@proxtractor/testing";
import { PuppeteerClickAction } from "./click.actions";

describe("PuppeteerClickAction", () => {
  let puppeteerClickAction: PuppeteerClickAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    puppeteerClickAction = module.getInjector("axios-delete").resolve<PuppeteerClickAction>();
  });

  it("should be created", () => {
    expect(puppeteerClickAction).toBeTruthy();
  });
});