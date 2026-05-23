export function saveGameToLocalStorage(computer) {
    saveComputersBoardSetup(computer);
}

export function restoreGameFromLocalStorage() {


}

export function removeGameFromLocalStorage() {
    localStorage.removeItem('computerBoard');
    location.reload();
}

// Save Computers board

export function saveComputersBoardSetup(computer) {
    localStorage.setItem('computerBoard', JSON.stringify(computer.gameBoard.grid));
}

export function restoreComputersBoardSetup(computer) {
    const saved = JSON.parse(localStorage.getItem('computerBoard'));
    if (!saved) return;

    computer.gameBoard.grid = saved;
}