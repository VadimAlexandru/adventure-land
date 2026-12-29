export const config = {

    scheduler: {
        interval: 250
    },

    combat: {

        target: {
            min_xp: 100,
            max_xp:100,
            no_target: true,
            path_check: true },

        priorities: {
            selectTarget: 1000,
            attack: 100,
            moveToTarget: 10
        }
    },

    recovery: {

        priorities: {
            regenHP: 100,
            useHP: 95,
            regenMP: 90,
            useMP: 85
        }
    },
    utility: {

        priorities: {
            loot: 10000
        }
    },

}