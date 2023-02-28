import { AgentException } from "../../core";

export class ChromiumAgentException extends AgentException {
    constructor(error: Error, kind: string) {
        super(error);
        this.kind = kind;
    }
}

export class CHROMIUM_CLOSE_FAILER extends ChromiumAgentException {
    constructor(error: Error) {
        super(error, 'CHROMIUM_CLOSE_FAILER');
    }
}

export class CHROMIUM_CONNECTION_FAILER extends ChromiumAgentException {
    constructor(error: Error) {
        super(error, 'CHROMIUM_CONNECTION_FAILER');
    }
}

export class CHROMIUM_LAUNCH_FAILER extends ChromiumAgentException {
    constructor(error: Error) {
        super(error, 'CHROMIUM_LAUNCH_FAILER');
    }
}

export class CHROMIUM_NEW_PAGE_FAILER extends ChromiumAgentException {
    constructor(error: Error) {
        super(error, 'CHROMIUM_NEW_PAGE_FAILER');
    }
}

export class CHROMIUM_PAGE_NAVIGATION_FAILER extends ChromiumAgentException {
    constructor(error: Error) {
        super(error, 'CHROMIUM_PAGE_NAVIGATION_FAILER');
    }
}


