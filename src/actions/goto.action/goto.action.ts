import { Action, ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "../../agent";

@PrxAction({
    selector: 'puppeteer-goto'
})
export class PuppeteerGoToAction extends Action {
    @Option({ name: 'url', required: true })
    url: string;
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: TaskContext): ActionObservable<TaskContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goto(this.url).then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}