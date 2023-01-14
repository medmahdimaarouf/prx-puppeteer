import { Task, BaseTask, Option, BaseDataPipe } from "core";
import { TaskContext } from "core/task/context";
import { Browser, Page } from "puppeteer";

@Task({
    name: 'Text'
})
export class TextTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;
    pipe: BaseDataPipe;
    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            const text = page.$eval(this.selector, (elm) => elm.textContent)
            this.pipe.accumulate(text);
            resolve(context);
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
    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.click(this.selector, this.hasOptions() ? { delay: this.delay, button: this.button, clickCount: this.clickCount } : undefined).then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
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

    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.hover(this.selector).then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
        })
    }
}

@Task({
    name: 'Focus'
})
export class FocusTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'selector', required: true })
    selector: string;

    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.focus(this.selector).then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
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

    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.type(this.selector, this.text).then(() => {
                resolve(this.context);
                this.pipe.accumulate(this.text)
            }).catch(error => reject(error))
        })
    }
}

@Task({
    name: 'NewPage'
})
export class NewPageTask extends BaseTask<TaskContext<Browser>> {

    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            browser.newPage().then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
        })
    }
}

@Task({
    name: 'GoTo'
})
export class GoToTask extends BaseTask<TaskContext<Browser>> {
    @Option({ name: 'url', required: true })
    url: string;
    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.goto(this.url).then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
        })
    }
}

@Task({
    name: 'GoBack'
})
export class GoBackTask extends BaseTask<TaskContext<Browser>> {

    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.goBack().then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
        })
    }
}

@Task({
    name: 'GoForward'
})
export class GoForwardTask extends BaseTask<TaskContext<Browser>> {

    start(context: TaskContext<Browser>): Promise<TaskContext<Browser>> {
        return new Promise(async (resolve, reject) => {
            const browser: Browser = context.agentConext.agent;
            let page: Page = await browser.pages()[0];
            page.goBack().then(() => {
                resolve(this.context);
            }).catch(error => reject(error))
        })
    }
}