import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"

export class Loot extends Action {
    constructor(priority = 100) {
        super("loot", priority)
    }

    getState() {
        return Object.keys(get_chests()).length > 0
            ? ActionState.READY
            : ActionState.SKIP
    }

    execute() {
        return loot()
    }
}