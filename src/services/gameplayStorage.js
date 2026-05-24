import { Ship } from "../models/ship.js";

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
    
    // Keep track of reconstructed ships by id to avoid duplicates
    const shipMap = {};

    computer.gameBoard.grid = saved;

    // Add ship object in cell that it's in
    const computerBoard = document.getElementById('computer-board');

    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const cell = saved[i][j];
            if (cell !== null) {
                // Create new ship if it is first time seeing this ID
                if (!shipMap[cell.id]) {
                    const ship = new Ship(cell.length);
                    ship.hitCount = cell.hitCount;
                    ship.id = cell.id;
                    shipMap[cell.id] = ship;
                }
                computer.gameBoard.grid[i][j] = shipMap[cell.id];
            }
        }
    }

    // Restore computer ships
    computer.gameBoard.ships = Object.values(shipMap);
}