import { Ship } from "../models/ship.js";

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

// Computer's next moves

export function saveCpuNextMoves(moves) {
    localStorage.setItem('cpuHitMoves', JSON.stringify(moves));
}

export function restoreCpuNextmoves() {
    const moves = JSON.parse(localStorage.getItem('cpuHitMoves'));
    if (!moves) 
        return [];
    return moves;
}

// Computer's active hits

export function saveCpuActiveHits(activeHits) {
    localStorage.setItem('cpuActiveMoves', JSON.stringify(activeHits));
}

export function restoreCpuActiveHits() {
    const moves = JSON.parse(localStorage.getItem('cpuActiveMoves'));
    if (!moves) 
        return [];
    return moves;
}