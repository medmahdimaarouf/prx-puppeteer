import { Browser, Page } from "puppeteer";
import { Observable } from "rxjs";
import { BaseDataPipe, BaseTask, Task, Option, TaskContext, TaskObservable } from "../core";


@Task({
    name: 'Text'
})
export class TextTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    pipe: BaseDataPipe;
    start(context: TaskContext<Browser>): TaskObservable<TaskContext<Browser>> {
        return new TaskObservable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            const text = page.$eval(this.selector, (elm) => elm.textContent)
            this.pipe.accumulate(text);
            return context;
            // susbcriber.next(context);
        })
    }
}

@Task({
    name: 'Click'
})
export class ClickTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'delay' })
    delay: number;
    @Option({ name: 'clickCount' })
    clickCount: number;
    @Option({ name: 'button' })
    button: 'left' | 'right' | 'middle' | 'back' | 'forward';
    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.click(this.selector, this.hasOptions() ? { delay: this.delay, button: this.button, clickCount: this.clickCount } : undefined).then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }

    hasOptions(): boolean {
        return this.delay != null && this.clickCount != null && this.button != null;
    }
}


@Task({
    name: 'Hover'
})
export class HoverTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.hover(this.selector).then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@Task({
    name: 'Focus'
})
export class FocusTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.focus(this.selector).then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@Task({
    name: 'Input'
})
export class InputTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    @Option({ name: 'text', required: true })
    text: string;

    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.type(this.selector, this.text).then(() => {
                susbcriber.next(this.context);
                this.pipe.accumulate(this.text)
            }).catch(error => susbcriber.error(error))
        })
    }
}

@Task({
    name: 'NewPage'
})
export class NewPageTask extends BaseTask<TaskContext<Browser>> {

    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            browser.newPage().then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@Task({
    name: 'GoTo'
})
export class GoToTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'url', required: true })
    url: string;
    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.goto(this.url).then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@Task({
    name: 'GoBack'
})
export class GoBackTask extends BaseTask<TaskContext<Browser>> {

    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.goBack().then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }
}

@Task({
    name: 'GoForward'
})
export class GoForwardTask extends BaseTask<TaskContext<Browser>> {

    start(context: TaskContext<Browser>): Observable<TaskContext<Browser>> {
        return new Observable(susbcriber => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = browser.pages()[0];
            page.goBack().then(() => {
                susbcriber.next(this.context);
            }).catch(error => susbcriber.error(error))
        })
    }
}