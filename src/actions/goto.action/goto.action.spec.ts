

import { PrxTest } from "@proxtractor/testing";
import { PuppeteerGoToAction } from "./goto.action";

describe("PuppeteerGoToAction", () => {
    let puppeteerGoToAction: PuppeteerGoToAction;

    beforeEach(async () => {
        const module = await PrxTest.createTestModule({});
        puppeteerGoToAction = module.getInjector("axios-delete").resolve<PuppeteerGoToAction>();
    });

    it("should be created", () => {
        expect(puppeteerGoToAction).toBeTruthy();
    });
});