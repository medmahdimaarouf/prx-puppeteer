import { ActionContext, Option, Action, PrxAction, DataAction, DataSchemaTextNode, ActionObservable, DataSchemaNode, IDataSchemaNode } from "../core";
import * as puppeteer from "puppeteer";
import { ChromiumBrowserAgent } from "../agent";

export abstract class PuppeteerAction extends Action<ChromiumBrowserAgent>{ }
export abstract class PuppeteerDataAction<D extends IDataSchemaNode> extends DataAction<ChromiumBrowserAgent, D>{ }


@PrxAction({
    selector: 'text',
})
export class TextAction extends PuppeteerDataAction<DataSchemaTextNode> {

    @Option({ name: 'selector', required: true })
    selector: string;
    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.$eval(this.selector, (elm) => elm.textContent).then(text => {
                    this.accumulate(new DataSchemaTextNode(text!));
                    subscriber.next(context);
                }, e => subscriber.error(e))
            }).catch(e => subscriber.error(e))
        })
    }

    public accumulate(data: DataSchemaTextNode, argKey?: string): void {
        this.data.value = data.value;
    }
}

@PrxAction({
    selector: 'Click'
})
export class ClickAction extends PuppeteerAction {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'delay' })
    delay: number;
    @Option({ name: 'clickCount' })
    clickCount: number;
    @Option({ name: 'button' })
    button: 'left' | 'right' | 'middle' | 'back' | 'forward';
    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.click(this.selector, this.hasOptions() ? { delay: this.delay, button: this.button, clickCount: this.clickCount } : undefined).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }

    hasOptions(): boolean {
        return this.delay != null && this.clickCount != null && this.button != null;
    }
}


@PrxAction({
    selector: 'Hover'
})
export class HoverAction extends PuppeteerAction {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.hover(this.selector).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'Focus'
})
export class FocusAction extends PuppeteerAction {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.focus(this.selector).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e));
        })
    }
}

@PrxAction({
    selector: 'Input'
})
export class InputAction extends PuppeteerAction {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'text', required: true })
    text: string;

    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.type(this.selector, this.text).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'NewPage'
})
export class NewPageAction extends PuppeteerAction {

    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage(0).then(() => {
                subscriber.next(context);
            }).catch(error => subscriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'GoTo'
})
export class GoToAction extends PuppeteerAction {
    @Option({ name: 'url', required: true })
    url: string;
    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goto(this.url).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'GoBack'
})
export class GoBackAction extends PuppeteerAction {

    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goBack().then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e));
        })
    }
}

@PrxAction({
    selector: 'GoForward'
})
export class GoForwardAction extends PuppeteerAction {

    start(context: ActionContext<ChromiumBrowserAgent>): ActionObservable<ActionContext<ChromiumBrowserAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goBack().then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

