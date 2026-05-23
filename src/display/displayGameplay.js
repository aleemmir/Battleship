export function displayGame(computer) {
    displayComputerBoard();
    hideClearBtn();
    hideStartBtn();
    renderComputerShips(computer);
}

function displayComputerBoard() {
    const computerDiv = document.getElementById('computer');
    computerDiv.style.display = 'flex';

    const computerBoard = document.getElementById('computer-board');
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const div = document.createElement('div');
            computerBoard.appendChild(div);
            div.setAttribute('data-cell', [i, j]);
            div.setAttribute('data-row', i);
            div.setAttribute('data-col', j);
        }
    }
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