import { Action, ActionContext, ActionObservable, DataSchemaTextNode, Option, PrxAction } from "@proxtractor/common";
import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "../agent";


@PrxAction({
    selector: 'text',
})
export class TextAction extends Action {

    @Option({ name: 'selector', required: true })
    selector: string;
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.$eval(this.selector, (elm) => elm.textContent).then(async text => {
                    this.accumulate(new DataSchemaTextNode(text!));
                    await subscriber.next(context);
                    subscriber.complete(context);
                }, e => subscriber.error(e))
            }).catch(e => subscriber.error(e))
        })
    }

    public accumulate(data: DataSchemaTextNode, argKey?: string): void {
        this.data.value = data.value;
    }
}

@PrxAction({
    selector: 'click'
})
export class ClickAction extends Action{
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
    start(context: ActionContext): ActionObservable<ActionContext> {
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


@PrxAction({
    selector: 'hover'
})
export class HoverAction extends Action {
    @Option({ name: 'selector', required: true })
    selector: string;
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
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

@PrxAction({
    selector: 'focus'
})
export class FocusAction extends Action {
    @Option({ name: 'selector', required: true })
    selector: string;
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.focus(this.selector).then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e));
        })
    }
}

@PrxAction({
    selector: 'input'
})
export class InputAction extends Action {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'text', required: true })
    text: string;
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.type(this.selector, this.text).then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'newPage'
})
export class NewPageAction extends Action {
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage(0).then(async () => {
                await subscriber.next(context);
                subscriber.complete(context);
            }).catch(error => subscriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'goto'
})
export class GoToAction extends Action {
    @Option({ name: 'url', required: true })
    url: string;
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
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

@PrxAction({
    selector: 'goback'
})
export class GoBackAction extends Action {
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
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

@PrxAction({
    selector: 'goforward'
})
export class GoForwardAction extends Action {
    constructor(private agent:ChromiumBrowserAgent){
        super()
    }
    start(context: ActionContext): ActionObservable<ActionContext> {
        return new ActionObservable(async subscriber => {
            this.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goBack().then(async () => {
                    await subscriber.next(context);
                    subscriber.complete(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

