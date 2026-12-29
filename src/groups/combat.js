import { ActionGroup } from "../core/ActionGroup.js"
import { MoveToTarget } from "../actions/movement/MoveToTarget.js";
import { Attack } from "../actions/combat/Attack.js"
import { TripleShot } from "../actions/combat/TripleShot.js"
import { SelectTarget } from "../actions/combat/SelectTarget.js";




export function createCombatGroup(config) {
    return new ActionGroup([
        new SelectTarget(config.target, config.priorities.selectTarget),
        new Attack(config.priorities.attack),
        new MoveToTarget(config.priorities.moveToTarget)
    ])
}
