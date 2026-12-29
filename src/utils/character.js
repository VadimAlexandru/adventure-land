export function missingHP() {
    return character.max_hp - character.hp
}

export function missingMP() {
    return character.max_mp - character.mp
}

export function hpPercent() {
    return character.hp / character.max_hp * 100
}

export function mpPercent() {
    return character.mp / character.max_mp * 100
}