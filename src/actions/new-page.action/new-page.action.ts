import { Action, ActionObservable, PrxAction, TaskContext } from "@proxtractor/common";
import { ChromiumBrowserAgent } from "../../agent";

@PrxAction({
    selector: 'puppeteeer-new-page'
})
export class PuppeteerNewPageAction extends Action {
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: TaskContext): ActionObservable<TaskContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage(0).then(async () => {
                await subscriber.next(context);
                subscriber.complete(context);
            }).catch(error => subscriber.error(error))
        })
    }
}