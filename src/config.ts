import { IDriverConfiguration } from "../core";

export interface PrxPuppeteerDriverConfig extends IDriverConfiguration {
    chromium: {
        wsEndpoint: string,
        args: Array<string>,
        headless: boolean,
        userData: string
    },
    data?: any,
    storage?: {
        directory: string,
        files_prefix?: string
    }
}