import { Scheduler } from "./core/Scheduler.js"


import { createRecoveryGroup } from "./groups/recovery.js"
import { createCombatGroup } from "./groups/combat.js"
import { createUtilityGroup } from "./groups/utility.js"
import { config } from "./config.js";
import {FarmingStrategy} from "./strategies/FarmingStrategy.js";


change_target(null)

const scheduler = new Scheduler(
    new FarmingStrategy()
)


scheduler
    .register("recovery", createRecoveryGroup(config.recovery))
    .register("combat", createCombatGroup(config.combat))
    .register("utility", createUtilityGroup(config.utility))
    .start(config.scheduler.interval)