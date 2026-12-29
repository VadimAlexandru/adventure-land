import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"
import { missingMP } from "../../utils/character.js"

export class RegenMP extends Action {
    constructor(priority = 80) {
        super("regen_mp", priority)
    }

    getState() {
        const amount = G.skills.regen_mp.output

        if (!amount || missingMP() < amount) {
            return ActionState.SKIP
        }

        if (is_on_cooldown(this.name)) {
            return ActionState.SKIP
        }

        return ActionState.READY
    }


}