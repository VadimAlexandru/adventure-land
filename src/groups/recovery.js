import { ActionGroup } from "../core/ActionGroup.js"

import { RegenHP } from "../actions/recovery/RegenHP.js"
import { RegenMP } from "../actions/recovery/RegenMP.js"
import { UseHP } from "../actions/recovery/UseHP.js"
import { UseMP } from "../actions/recovery/UseMP.js"


export function createRecoveryGroup(config) {
    return new ActionGroup([
        new RegenHP(config.priorities.regenHP),
        new UseHP(config.priorities.useHP),
        new RegenMP(config.priorities.regenMP),
        new UseMP(config.priorities.useMP)
    ])
}
