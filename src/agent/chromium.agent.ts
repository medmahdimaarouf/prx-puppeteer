import { AgentException, BrowserAgent } from "core";
import * as puppeteer from "puppeteer";
import { CHROMIUM_CLOSE_FAILER, CHROMIUM_CONNECTION_FAILER, CHROMIUM_LAUNCH_FAILER, CHROMIUM_NEW_PAGE_FAILER, CHROMIUM_PAGE_NAVIGATION_FAILER } from "./exceptions";

export class ChromiumAgent extends BrowserAgent {
    private startTime: number;
    private browser: puppeteer.Browser;
    private constructor(browser: puppeteer.Browser) {
        super();
        this.browser = browser;
        this.startTime = Date.now();
    }
    /** @Todo deprecated function usage ( affect startTime ) */
    public static fromConnection(options: puppeteer.ConnectOptions): Promise<ChromiumAgent> {
        return new Promise((resolve: (agent: ChromiumAgent) => void, reject: (exception: AgentException) => void) => {
            puppeteer.connect(options).then(browser => resolve(new ChromiumAgent(browser))).catch(error => {
                reject(new CHROMIUM_CONNECTION_FAILER(error))
            })
        })
    }

    public static launch(): Promise<BrowserAgent> {
        return new Promise((resolve: (agent: ChromiumAgent) => void, reject: (exception: AgentException) => void) => {
            puppeteer.launch().then(browser => resolve(new ChromiumAgent(browser))).catch(error => reject(new CHROMIUM_LAUNCH_FAILER(error)))
        })
    }

    public close(silent?: boolean): Promise<void> {
        this.browser.process();
        return new Promise((resolve: () => void, reject: (exception: AgentException) => void) => {
            this.browser.close().then(() => resolve()).catch(error => reject(new CHROMIUM_CLOSE_FAILER(error)))
        });
    }

    public newPage(url?: string): Promise<puppeteer.Page> {
        return new Promise((resolve: (page: puppeteer.Page) => void, reject: (exception: AgentException) => void) => {
            this.browser.newPage().then(page => {
                if (!url) resolve(page);
                else page.goto(url).then(response => resolve(page)).catch(error => reject(new CHROMIUM_PAGE_NAVIGATION_FAILER(error)))
            }).catch(error => reject(new CHROMIUM_NEW_PAGE_FAILER(error)))
        });

    }
}