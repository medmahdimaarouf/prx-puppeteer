import { PuppeteerChromiumAgent } from "./agent";
import { BrowserDriver } from "./core";

export class PrxPuppeteerDriver extends BrowserDriver<PuppeteerChromiumAgent>{
    getAgent(): PuppeteerChromiumAgent {
        throw new Error("Method not implemented.");
    }
    closeAgent(): void {
        throw new Error("Method not implemented.");
    }

}