import {ActionState} from "./ActionState.js";

export class ActionGroup {
    #running = false
    #actions = []

    constructor(actions) {
        this.#actions = [...actions].sort(
            (a,b) => b.priority - a.priority
        )
    }

    getAction(name) {
        return this.#actions.find(action => action.name === name)
    }

    resetPriorities() {
        for (const action of this.#actions) {
            action.resetPriority()
        }
    }

    disable() {
        for(const action of this.#actions) {
            action.priority = 0
        }
    }

    enable() {
        this.resetPriorities()
    }

    async execute() {
        if(this.#running) {
            return
        }
        this.#running = true

        try {
            this.#actions.sort((a, b) => b.priority - a.priority)
            for (const action of this.#actions) {
                try {
                    if (action.priority <= 0) continue
                    const state = action.getState()
                    if(state === ActionState.WAIT) {
                        return
                    }
                    if(state !== ActionState.READY) {
                        continue
                    }
                    await action.execute()
                    return
                } catch (error) {
                    console.error(action.name, error)
                }

            }

        } finally {
            this.#running = false
        }

    }


    isRunning() {
        return this.#running
    }

}