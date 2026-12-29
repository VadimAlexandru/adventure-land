import { ActionGroup } from "../core/ActionGroup.js"
import { Loot } from "../actions/utility/Loot.js";




export function createUtilityGroup(config) {
    return new ActionGroup([
        new Loot(config.priorities.loot)
    ])
}
