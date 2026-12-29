import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"

export class Attack extends Action {
    constructor(priority = 10) {
        super("attack", priority)
    }

    getState() {
        const target = get_targeted_monster()

        if (!target || !can_attack(target)) {
            return ActionState.SKIP
        }

        return ActionState.READY
    }

    execute() {
        return attack(get_targeted_monster())
    }
}