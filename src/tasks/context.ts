import { TaskContext } from "core";
import { ChromiumAgent } from "src/agent/chromium.agent";
import { ChromiumAgentContext } from "src/agent/context";

export class PuppeteerTaskContext extends TaskContext<ChromiumAgent> {
    constructor(agent: ChromiumAgentContext) {
        super(agent)
    }
}