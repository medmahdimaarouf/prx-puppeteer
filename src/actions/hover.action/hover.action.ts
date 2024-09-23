import { Action, ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "../../agent";

@PrxAction({
    selector: 'hover'
})
export class PuppeteerHoverAction extends Action {
    @Option({ name: 'selector', required: true })
    selector: string;
    constructor(private agent: ChromiumBrowserAgent) {
        super()
    }
    start(context: TaskContext): ActionObservable<TaskContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.hover(this.selector).then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}