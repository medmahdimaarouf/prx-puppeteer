import { PrxTest } from "@proxtractor/testing";
import { PuppeteerGoForwardAction } from "./go-forward.action";

describe("PuppeteerGoForwardAction", () => {
    let puppeteerGoForwardAction: PuppeteerGoForwardAction;

    beforeEach(async () => {
        const module = await PrxTest.createTestModule({});
        puppeteerGoForwardAction = module.getInjector("axios-delete").resolve<PuppeteerGoForwardAction>();
    });

    it("should be created", () => {
        expect(puppeteerGoForwardAction).toBeTruthy();
    });
});