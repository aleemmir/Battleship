import { Ship } from "../models/ship.js";

export function saveSetupToLocalStorage(placements) {
    saveUsersBoardSetup(placements);
    saveSelectedCells();
    savePlacedShips();
}

export function restoreSetupFromLocalStorage(player) {
    restoreUsersBoardSetup(player);
    restoreSelectedCells();
    restorePlacedShips();

}

export function removeSetupFromLocalStorage() {
    localStorage.removeItem('usersBoardSetup');
    localStorage.removeItem('selectedCells');
    localStorage.removeItem('placedShips');
    location.reload();
}

// Users board setup

function saveUsersBoardSetup(placements) {
    if (placements.length > 0)
        localStorage.setItem('usersBoardSetup', JSON.stringify(placements));
}

function restoreUsersBoardSetup(player) {
    const placements = JSON.parse(localStorage.getItem('usersBoardSetup'));

    if (placements) {
        placements.forEach(({ length, startRow, startCol, rowDir, colDir }) => {
            player.releaseShip(length, startRow, startCol, rowDir, colDir);
        });
    } 
}

// Selected Cells

function saveSelectedCells() {
    const userBoard = document.getElementById('user-board');
    const selected = [...userBoard.querySelectorAll('.selected')].map(div => div.dataset.cell);
    if (selected.length > 0) 
        localStorage.setItem('selectedCells', JSON.stringify(selected));
}

function restoreSelectedCells() {
    const savedCells = JSON.parse(localStorage.getItem('selectedCells'));

    if (savedCells) {
        savedCells.forEach(cell => {
            const div = document.querySelector(`[data-cell="${cell}"]`);
            if (div)
                div.classList.add('selected');
        });
    }
}

// Placed Ships

function savePlacedShips() {
    const ships = document.getElementById('ships');
    const placedShips = [...ships.querySelectorAll('[data-placed="true"]')].map(div => div.dataset.number);
    if (placedShips.length > 0) 
        localStorage.setItem('placedShips', JSON.stringify(placedShips));
}

function restorePlacedShips() {
    const placedShips = JSON.parse(localStorage.getItem('placedShips'));

    if (placedShips) {
        placedShips.forEach(shipNum => {
            const ship = document.querySelector(`[data-number="${shipNum}"]`);
            if (ship) {
                ship.style.display = 'none';
                ship.dataset.placed = 'true';
            } 
        });
    }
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