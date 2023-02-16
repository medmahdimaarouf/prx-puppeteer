import { ActionContext, Option, BaseAction, PrxAction } from "../core";
import { Browser, Page } from "puppeteer";
import { Observable } from "rxjs";

@PrxAction({
    selector: 'text',
})
export class TextAction extends BaseAction<ActionContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            const text = page.$eval(this.selector, (elm) => elm.textContent)
            //this.pipe.accumulate(text);
            // return context;
            susbcriber.next(context);
        })
    }
}

@PrxAction({
    selector: 'Click'
})
export class ClickAction extends BaseAction<ActionContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'delay' })
    delay: number;
    @Option({ name: 'clickCount' })
    clickCount: number;
    @Option({ name: 'button' })
    button: 'left' | 'right' | 'middle' | 'back' | 'forward';
    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.click(this.selector, this.hasOptions() ? { delay: this.delay, button: this.button, clickCount: this.clickCount } : undefined).then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }

    hasOptions(): boolean {
        return this.delay != null && this.clickCount != null && this.button != null;
    }
}


@PrxAction({
    selector: 'Hover'
})
export class HoverAction extends BaseAction<ActionContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.hover(this.selector).then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'Focus'
})
export class FocusAction extends BaseAction<ActionContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.focus(this.selector).then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'Input'
})
export class InputAction extends BaseAction<ActionContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'text', required: true })
    text: string;

    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.type(this.selector, this.text).then(() => {
                susbcriber.next(context);
                //this.pipe.accumulate(this.text)
            }).catch(error => susbcriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'NewPage'
})
export class NewPageAction extends BaseAction<ActionContext<Browser>> {

    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            browser.newPage().then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'GoTo'
})
export class GoToAction extends BaseAction<ActionContext<Browser>> {
    @Option({ name: 'url', required: true })
    url: string;
    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.goto(this.url).then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'GoBack'
})
export class GoBackAction extends BaseAction<ActionContext<Browser>> {

    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.goBack().then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@PrxAction({
    selector: 'GoForward'
})
export class GoForwardAction extends BaseAction<ActionContext<Browser>> {

    start(context: ActionContext<Browser>): Observable<ActionContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.goBack().then(() => {
                susbcriber.next(context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

