import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"


export class SelectTarget extends Action {
    #filter
    constructor(filter, priority = 1000) {
        super("select_target", priority)
        this.#filter = filter
    }

    getState() {
        const target = get_targeted_monster()

        if (!target || target.dead || !target.visible || target.hp <= 0) {
            return ActionState.READY
        }

        return ActionState.SKIP
    }

    execute() {
        const target = get_nearest_monster(this.#filter)

        if (target) {
            change_target(target)
        }
    }
}