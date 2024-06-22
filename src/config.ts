import { ConnectOptions } from "puppeteer";

export const PRX_DRIVER_CONFIG_TOKEN = "puppeteer-chromium-config";

export interface PrxPuppeteerDataConfig {}
export interface PrxPuppeteerStorageConfig {
  directory: string;
  files_prefix?: string;
}

export interface PrxPuppeteerModuleConfig {
  chromium: ConnectOptions;
  data?: PrxPuppeteerDataConfig;
  storage?: PrxPuppeteerStorageConfig;
}
