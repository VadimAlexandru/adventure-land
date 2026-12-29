import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"
import { missingHP } from "../../utils/character.js"

export class RegenHP extends Action {
    constructor(priority = 100) {
        super("regen_hp", priority)
    }

    getState() {
        const amount = G.skills.regen_hp.output

        if (!amount || missingHP() < amount) {
            return ActionState.SKIP
        }

        if (is_on_cooldown(this.name)) {
            return ActionState.SKIP
        }

        return ActionState.READY
    }


}