import { BaseTask, Task, TaskContext } from "core";
import { PuppeteerTaskContext } from "./context";

@Task({
    name: 'NewPage'
})
export class NewPageTask extends BaseTask<PuppeteerTaskContext> {

    run(context: PuppeteerTaskContext): Promise<PuppeteerTaskContext> {
        return new Promise((resolve, reject) => {
            context.getAgent().newPage().then(page => {
                resolve(context);
            }).catch(error => reject(error));
        })
    }

    preRun(): void {
        throw new Error("Method not implemented.");
    }
    onFinish(): void {
        throw new Error("Method not implemented.");
    }
}

@Task({
    name: 'ClosePage'
})
export class ClosePageTask extends BaseTask<PuppeteerTaskContext> {

    run(context: PuppeteerTaskContext): Promise<PuppeteerTaskContext> {
        return new Promise((resolve, reject) => {
            context.getAgent().close().then(page => {
                resolve(context);
            }).catch(error => reject(error));
        })
    }

    preRun(): void {
        throw new Error("Method not implemented.");
    }
    onFinish(): void {
        throw new Error("Method not implemented.");
    }
}

@Task({
    name: 'Crawl'
})
export class CrawlTask extends BaseTask<PuppeteerTaskContext> {

    context: PuppeteerTaskContext;
    run(context: PuppeteerTaskContext): Promise<PuppeteerTaskContext> {
        this.context = context;
        return new Promise((resolve, reject) => {

        })
    }

    preRun(): void {
        this.context.getAgent().newPage().then(page => {
            this.context = this.context;
        });
    }
    onFinish(): void {
        this.context.getAgent().close();
    }
}