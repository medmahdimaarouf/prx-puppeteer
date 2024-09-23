import { Action, ActionObservable, PrxAction, TaskContext } from "@proxtractor/common";
import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "../../agent";

@PrxAction({
    selector: 'puppeteer-goback'
})
export class PuppeteerGoBackAction extends Action {
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: TaskContext): ActionObservable<TaskContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goBack().then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e));
        })
    }
}