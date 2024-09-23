import { PrxTest } from "@proxtractor/testing";
import { PuppeteerGoBackAction } from "./go-back.action";

describe("PuppeteerGoBackAction", () => {
    let puppeteerGoBackAction: PuppeteerGoBackAction;

    beforeEach(async () => {
        const module = await PrxTest.createTestModule({});
        puppeteerGoBackAction = module.getInjector("axios-delete").resolve<PuppeteerGoBackAction>();
    });

    it("should be created", () => {
        expect(puppeteerGoBackAction).toBeTruthy();
    });
});