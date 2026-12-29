export class FarmingStrategy {
    #retreating = false

    evaluate(scheduler) {
        const combat = scheduler.getGroup("combat")

        combat.resetPriorities()

      const np =character.max_mp -  character.mp

      if(np > 50) {
          this.#retreating = true
          console.log("change strategy")
      }


        if (this.#retreating) {
            combat.getAction("attack").priority = 0
            combat.getAction("select_target").priority = 0
            combat.getAction("move_to_target").priority = 0

            //combat.getAction("move_to_home").priority = 10000
        }
    }
}