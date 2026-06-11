import { displayComputerBoard } from "./displayComputerBoard.js";

export function displayGame() {
    hideClearBtn();
    hideStartBtn();
    showRestartBtn();
    displayComputerBoard();
}

function hideClearBtn() {
    const clearBtn = document.getElementById('clear-btn');
    clearBtn.style.display = 'none';
}

function hideStartBtn() {
    const startBtn = document.getElementById('start-btn');
    startBtn.style.display = 'none';
}

export function showRestartBtn() {
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.style.removeProperty('display');
} 

export function styleHover(user, cell, callback) {
    const r = cell.getAttribute('data-row');
    const c = cell.getAttribute('data-col');

    if (user.opponent.gameBoard.attackedCells.includes(`${r},${c}`)) 
        return;
    else
        callback(cell, 'hover');
}

export function styleAttack(player, element, r, c, boardId) {
    // Hit or miss
    if (player.opponent.gameBoard.grid[r][c] !== null) {
        element.classList.add('hit');
        // Style when ship is sunk
        if (player.opponent.gameBoard.grid[r][c].isSunk()) {
            styleSunkedShip(player, r, c, boardId);
        }
    } else {
        element.classList.add('miss');
    }
}

function styleSunkedShip(player, r, c, boardId) {
    const sunkenCells = getSunkenCells(player, r, c);
    const board = document.getElementById(boardId);

    sunkenCells.forEach(cell => {
        const div = board.querySelector(`[data-cell="${cell[0]},${cell[1]}"]`);
        div.classList.remove('hit');
        div.classList.add('sunken');
    });
}

function getSunkenCells(player, r, c) {
    if (!player.opponent.gameBoard.grid[r][c]) 
        return false;

    const shipId = player.opponent.gameBoard.grid[r][c].id;

    let sunkenCells = [];

    const board = player.opponent.gameBoard.grid;
    board.forEach((row, i) => {
        row.forEach((cell, j) => {
            if (cell !== null && cell.id === shipId) {
                sunkenCells.push([i, j]);
            }
        });
    });

    return sunkenCells;
}