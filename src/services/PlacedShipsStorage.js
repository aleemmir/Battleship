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