export function saveGameToLocalStorage(user, computer) {

}

export function restoreGameFromLocalStorage(user, computer) {

}

export function removeGameFromLocalStorage() {
    localStorage.removeItem('computerBoard');
    location.reload();
}



// Used Attacks

function savedUsedAttacks(user, computer) {
    const userAttacks = user.gameBoard.usedAttacks;
    const computerAttacks = computer.gameBoard.usedAttacks;
    console.log(userAttacks.length, computerAttacks.length);
}