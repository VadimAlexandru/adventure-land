import { Action } from "../../core/Action.js"
import { ActionState } from "../../core/ActionState.js"

export class MoveToTarget extends Action {
    #rangeMultiplier

    constructor(priority = 10, rangeMultiplier = 0.95) {
        super("move_to_target", priority)

        this.#rangeMultiplier = rangeMultiplier
    }

    getState() {
        const target = get_targeted_monster()

        if (!target || target.dead) {
            return ActionState.SKIP
        }

        if (is_moving(character)) {
            return ActionState.SKIP
        }

        if (is_in_range(target)) {
            return ActionState.SKIP
        }

        return ActionState.READY
    }

    execute() {
        const target = get_targeted_monster()

        if (!target) return

        const dx = target.real_x - character.real_x
        const dy = target.real_y - character.real_y

        const distance = Math.hypot(dx, dy)
        const range = character.range * this.#rangeMultiplier
        const step = distance - range

        if (step <= 0) return

        const x = character.real_x + dx / distance * step
        const y = character.real_y + dy / distance * step

        move(x, y).catch(error => {
            console.error(this.name, error)
        })
    }
}