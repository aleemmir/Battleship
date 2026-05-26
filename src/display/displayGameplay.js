export function displayGame(computer) {
    hideClearBtn();
    hideStartBtn();
    renderComputerShips(computer);
}

function hideClearBtn() {
    const clearBtn = document.getElementById('clear-btn');
    clearBtn.style.display = 'none';
}

function hideStartBtn() {
    const startBtn = document.getElementById('start-btn');
    startBtn.style.display = 'none';
}

export function renderComputerShips(computer) {
    const computerBoard = document.getElementById('computer-board');
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            if (computer.gameBoard.grid[i][j] !== null) {
                const cell = computerBoard.querySelector(`[data-cell="${i},${j}"]`);
                cell.classList.add('selected');
            }
        }
    }
}

export function styleHover(computer, cell, colour) {
    const r = cell.getAttribute('data-row');
    const c = cell.getAttribute('data-col');

    if (computer.gameBoard.usedAttacks.includes(`${r},${c}`)) 
        return;
    else
        cell.style.backgroundColor = colour;
}

export function styleAttack(player, element, r, c) {
    // Hit or miss
    if (player.gameBoard.grid[r][c] !== null) {
        element.style.backgroundColor = 'lime';
        // Style when ship is sunk
        if (player.gameBoard.grid[r][c].isSunk())
            styleSunkedShip(player, r, c);
    } else {
        element.style.backgroundColor = 'red';
    }
}

function styleSunkedShip(player, r, c) {
    const sunkenCells = getSunkenCells(player, r, c);

    player = (player === user) ? 'user' : 'computer';

    const board = document.getElementById(`${player}-board`);

    sunkenCells.forEach(cell => {
        const div = board.querySelector(`[data-cell="${cell[0]},${cell[1]}"]`);
        div.style.backgroundColor = 'yellow';
    });
}

function getSunkenCells(player, r, c) {
    const shipId = player.gameBoard.grid[r][c].id;

    let sunkenCells = [];

    const board = player.gameBoard.grid;
    board.forEach((row, i) => {
        row.forEach((cell, j) => {
            if (cell !== null && cell.id === shipId) {
                sunkenCells.push([i, j]);
            }
        });
    });

    return sunkenCells;
}