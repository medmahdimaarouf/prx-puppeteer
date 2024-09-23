import { Action, ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "../../agent";

@PrxAction({
    selector: 'click'
})
export class PuppeteerClickAction extends Action{
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'delay' })
    delay: number;
    @Option({ name: 'clickCount' })
    clickCount: number;
    @Option({ name: 'button' })
    button: 'left' | 'right' | 'middle' | 'back' | 'forward';

    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    
    start(context: TaskContext): ActionObservable<TaskContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.click(this.selector, this.hasOptions() ? { delay: this.delay, button: this.button, clickCount: this.clickCount } : undefined).then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }

    hasOptions(): boolean {
        return this.delay != null && this.clickCount != null && this.button != null;
    }
}