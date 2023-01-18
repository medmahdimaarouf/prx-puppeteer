import { Module, CommonModule } from "./core";
import { TextTask, ClickTask, HoverTask, FocusTask, InputTask, NewPageTask, GoBackTask, GoForwardTask } from "./tasks";

@Module({
    decalration: [
        TextTask,
        ClickTask,
        HoverTask,
        FocusTask,
        InputTask,
        NewPageTask,
        GoBackTask,
        GoForwardTask,
        GoForwardTask
    ],
    imports: [
        CommonModule
    ],
    exports: [
        TextTask,
        ClickTask,
        HoverTask,
        FocusTask,
        InputTask,
        NewPageTask,
        GoBackTask,
        GoForwardTask,
        GoForwardTask
    ]
})
export class PrxPuppeteerModule {

}