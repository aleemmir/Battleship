import { Ship } from "../models/ship.js";

export function saveUsersBoard(user) {
    localStorage.setItem('usersBoard', JSON.stringify(user.gameBoard.grid));
}

export function restoreUsersBoard(user) {
    const saved = JSON.parse(localStorage.getItem('usersBoard'));
    if (!saved) return;

    const shipMap = {};

    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const cell = saved[i][j];
            if (cell !== null) {
                if (!shipMap[cell.id]) {
                    const ship = new Ship(cell.length);
                    ship.hitCount = cell.hitCount;
                    ship.id = cell.id;
                    shipMap[cell.id] = ship;
                }
                user.gameBoard.grid[i][j] = shipMap[cell.id];
            }
        }
    }

    user.gameBoard.ships = Object.values(shipMap);
}

