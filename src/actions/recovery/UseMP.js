import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"
import { missingMP } from "../../utils/character.js"

export class UseMP extends Action {
    constructor(priority = 70) {
        super("use_mp", priority)
    }

    getState() {
        const amount = G.items.mpot0.gives.find(
            ([stat]) => stat === "mp"
        )?.[1]

        if (!amount || missingMP() < amount) {
            return ActionState.SKIP
        }

        if (locate_item("mpot0") === -1) {
            return ActionState.SKIP
        }

        if (is_on_cooldown(this.name)) {
            return ActionState.SKIP
        }

        return ActionState.READY
    }


}