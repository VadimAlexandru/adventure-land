export class Scheduler {
    #groups = new Map()
    #timer = null
    #strategy

    constructor(strategy = null) {
        this.#strategy = strategy
    }

    getGroup(name) {
        return this.#groups.get(name)
    }

    register(name,group) {
        this.#groups.set(name,group)

        return this
    }

    tick() {
        this.#strategy?.evaluate(this)
        for (const [name, group] of this.#groups) {
            group.execute().catch(error => {
                console.error(name, error)
            })
        }

    }

    start(interval = 250) {
        if(this.#timer !== null) {
            return
        }
        this.#timer = setInterval(() => {
            this.tick()
        }, interval)
    }

    stop() {
        if(this.#timer === null) {
            return
        }

        clearInterval(this.#timer)
        this.#timer = null
    }

}