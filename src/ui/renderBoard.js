import { Player } from "../models/player.js";

export function displayUserBoard() {
    generateBoard();
    generateShips();
}

function generateBoard() {
    let user = new Player('Steve', 'human');
    const board = user.gameBoard.grid

    const container = document.getElementById('initial-board');
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const div = document.createElement('div');
            container.appendChild(div);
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
        ship.setAttribute('data-id', crypto.randomUUID());
        shipsContainer.appendChild(ship);

        for (let i = 0; i < shipLength; i++) {
            const div = document.createElement('div');
            ship.appendChild(div);
        }
    });
}