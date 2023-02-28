import { ActionContext, Option, Action, PrxAction, DataAction, DataSchemaTextNode } from "../../core";
import * as puppeteer from "puppeteer";
import { Observable } from "rxjs";
import { ChromiumBrowserAgent } from "../agent";

@PrxAction({
    selector: 'text',
})
export class TextAction extends DataAction<ChromiumBrowserAgent, DataSchemaTextNode> {

    @Option({ name: 'selector', required: true })
    selector: string;
    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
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
    selector: 'click'
})
export class ClickAction extends Action<ChromiumBrowserAgent> {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'delay' })
    delay: number;
    @Option({ name: 'clickCount' })
    clickCount: number;
    @Option({ name: 'button' })
    button: 'left' | 'right' | 'middle' | 'back' | 'forward';
    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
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
    selector: 'hover'
})
export class HoverAction extends Action<ChromiumBrowserAgent> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.hover(this.selector).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'focus'
})
export class FocusAction extends Action<ChromiumBrowserAgent> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.focus(this.selector).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e));
        })
    }
}

@PrxAction({
    selector: 'input'
})
export class InputAction extends Action<ChromiumBrowserAgent> {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'text', required: true })
    text: string;

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.type(this.selector, this.text).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'new-page'
})
export class NewPageAction extends Action<ChromiumBrowserAgent> {

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage(0).then(() => {
                subscriber.next(context);
            }).catch(error => subscriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'goto'
})
export class GoToAction extends Action<ChromiumBrowserAgent> {
    @Option({ name: 'url', required: true })
    url: string;
    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goto(this.url).then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'go-back'
})
export class GoBackAction extends Action<ChromiumBrowserAgent> {

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goBack().then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e));
        })
    }
}

@PrxAction({
    selector: 'go-forward'
})
export class GoForwardAction extends Action<ChromiumBrowserAgent> {

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                page.goBack().then(() => {
                    subscriber.next(context);
                }).catch(error => subscriber.error(error))
            }).catch(e => subscriber.error(e))
        })
    }
}

