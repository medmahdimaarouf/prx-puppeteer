import { ActionContext, Option, BaseAction, PrxAction } from "../core";
import * as puppeteer from "puppeteer";
import { Observable } from "rxjs";
import { ChromiumBrowserAgent } from "proxtractor-puppeteer/agent";

@PrxAction({
    selector: 'text',
})
export class TextAction extends BaseAction<ChromiumBrowserAgent> {
    @Option({ name: 'selector', required: true })
    selector: string;
    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage<puppeteer.Page>(0).then(page => {
                const text = page.$eval(this.selector, (elm) => elm.textContent)
                //this.pipe.accumulate(text);
                // return context;
                subscriber.next(context);
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'Click'
})
export class ClickAction extends BaseAction<ChromiumBrowserAgent> {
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
    selector: 'Hover'
})
export class HoverAction extends BaseAction<ChromiumBrowserAgent> {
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
    selector: 'Focus'
})
export class FocusAction extends BaseAction<ChromiumBrowserAgent> {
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
    selector: 'Input'
})
export class InputAction extends BaseAction<ChromiumBrowserAgent> {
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
    selector: 'NewPage'
})
export class NewPageAction extends BaseAction<ChromiumBrowserAgent> {

    start(context: ActionContext<ChromiumBrowserAgent>): Observable<ActionContext<ChromiumBrowserAgent>> {
        return new Observable(subscriber => {
            context.agent.getPage(0).then(() => {
                subscriber.next(context);
            }).catch(error => subscriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'GoTo'
})
export class GoToAction extends BaseAction<ChromiumBrowserAgent> {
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
    selector: 'GoBack'
})
export class GoBackAction extends BaseAction<ChromiumBrowserAgent> {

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
    selector: 'GoForward'
})
export class GoForwardAction extends BaseAction<ChromiumBrowserAgent> {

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

