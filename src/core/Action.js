export class Action {
    #name
    #priority
    #basepriority

    constructor(name, priority) {
        if(new.target === Action) {
            throw new Error("Action is an abstract class")
        }

        this.#name = name
        this.#priority = priority
        this.#basepriority = priority
    }

    get name() {
        return this.#name
    }

    get priority() {
        return this.#priority
    }

    set priority(value) {
        this.#priority = value
    }

    resetPriority() {
        this.#priority = this.#basepriority
    }

    getState() {
        throw new Error("getState() must be implemented")
    }


    async execute() {
        console.log(`used: ${this.name}`)
        return use_skill(this.name)
    }

}