import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"
import { missingHP } from "../../utils/character.js"

export class UseHP extends Action {
    constructor(priority = 90) {
        super("use_hp", priority)
    }

    getState() {
        const amount = G.items.hpot0.gives.find(
            ([stat]) => stat === "hp"
        )?.[1]

        if (!amount || missingHP() < amount) {
            return ActionState.SKIP
        }

        if (locate_item("hpot0") === -1) {
            return ActionState.SKIP
        }

        if (is_on_cooldown(this.name)) {
            return ActionState.SKIP
        }

        return ActionState.READY
    }


}