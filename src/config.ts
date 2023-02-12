import { PrxRootModuleConfig } from "core/module/config";

export interface PrxPuppeteerModuleConfig extends PrxRootModuleConfig {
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