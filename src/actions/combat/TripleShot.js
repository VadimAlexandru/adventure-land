import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"

export class TripleShot extends Action {
    #manaWaitThreshold

    constructor(priority = 100, manaWaitThreshold = 30) {
        super("3shot", priority)

        this.#manaWaitThreshold = manaWaitThreshold
    }

    getState() {
        const target = get_targeted_monster()

        if (!target) return ActionState.SKIP

        if (!is_in_range(target, this.name)) {
            return ActionState.SKIP
        }

        if (is_on_cooldown(this.name)) {
            return ActionState.SKIP
        }

        const missingMana =
            G.skills[this.name].mp - character.mp

        if (missingMana <= 0) {
            return ActionState.READY
        }

        if (missingMana <= this.#manaWaitThreshold) {
            return ActionState.WAIT
        }

        return ActionState.SKIP
    }

    execute() {
        return use_skill(this.name, get_targeted_monster())
    }
}