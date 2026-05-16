import { Player } from "../models/player.js";

export function displayUserBoard() {
    generateBoard();
    generateShips();
}

function generateBoard() {
    const container = document.getElementById('initial-board');
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const div = document.createElement('div');
            container.appendChild(div);
            div.setAttribute('data-cell', [i, j]);
            div.setAttribute('data-row', i);
            div.setAttribute('data-col', j);
        }
    }
}

function generateShips() {
    const shipsContainer = document.getElementById('ships');

    const shipLengths = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];

    shipLengths.forEach(shipLength => {

        const ship = document.createElement('div');
        ship.classList.add("ship");
        ship.setAttribute("data-length", shipLength);
        ship.setAttribute('data-selected', false);
        shipsContainer.appendChild(ship);

        for (let i = 0; i < shipLength; i++) {
            const div = document.createElement('div');
            ship.appendChild(div);
        }
    });
}

export function clearBoard(player, board, ships) {
    // Clear grid
    player.gameBoard.grid.clearGrid();
    removeSelect(ships);
    // Unhide all ships
    ships.forEach(ship => {
        ship.removeAttribute('style');
    });
}

export function renderHoverEffect(placement, callback) {
    placement.forEach(cell => {
        const div = document.querySelector(`[data-cell="${cell[0]},${cell[1]}"]`);
        callback(div, 'selected');
    });
}

export function addClass(element, className) {
    element.classList.add(className);
}

export function removeClass(element, className) {
    element.classList.remove(className);
}