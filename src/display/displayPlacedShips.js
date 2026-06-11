export function displayBoardSetup(player) {
    removeUsernameDisplay();
    showSetupDisplay();
    hideUserName(); // Since there is only one board on the screen
    generateBoard();
    generateShips(player);
}

function removeUsernameDisplay() {
    const usernameForm = document.getElementById('username-form');
    usernameForm.style.display = 'none';
}

function showSetupDisplay() {
    const setupGame = document.getElementById('game');
    setupGame.style.display = 'flex';
}

function hideUserName() {
    const username = document.getElementById('username');
    username.style.display = 'none';
}

export function generateBoard() {
    const container = document.getElementById('user-board');
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const div = document.createElement('div');
            container.appendChild(div);
            div.setAttribute('data-cell', [i, j]);
            div.setAttribute('data-row', i);
            div.setAttribute('data-col', j);
            addClass(div, 'cell');
        }
    }
}

function generateShips(player) {
    const shipsContainer = document.getElementById('ships');

    const shipsObj = player.ships();

    shipsObj.forEach(shipObj => {
        const ship = document.createElement('div');
        ship.classList.add("ship");
        ship.setAttribute("data-length", shipObj.size);
        addClass(ship, shipObj.className);
        ship.setAttribute('data-selected', false);
        ship.setAttribute('data-placed', false);
        shipsContainer.appendChild(ship);

        for (let i = 0; i < shipObj.size; i++) {
            const div = document.createElement('div');
            ship.appendChild(div);
        }
    });

    // Give each ship a number
    const ships = shipsContainer.querySelectorAll('.ship');
    for (let i = 0; i < ships.length; i++) {
        let ship = ships[i];
        ship.setAttribute('data-number', i+1);
    }
}

export function clearBoard(player, board, ships) {
    // Clear grid
    player.gameBoard.clearGrid();

    // Unhide all ships and update the data-selected attribute to false
    ships.forEach(ship => {
        ship.removeAttribute('style');
        // Update data-selected attribute to be false
        ship.setAttribute('data-selected', false);
    });
    // Clear styling from board
    board.querySelectorAll('div').forEach(cell => {
        removeClass(cell, 'selected');
    });
}

export function removeShipDisplay(ship) {
    if (ship.dataset.selected === 'true') {
        // Hide the ship from display
        ship.style.display = 'none';
        // Update data-selected attribute to be false
        ship.setAttribute('data-selected', false);
        // Remove selected class from all cells (ship's children)
        ship.childNodes.forEach(cell => cell.classList.remove('selected'));
    }
}

export function renderStartBtn(result) {
    if (result) {
        const startBtn = document.getElementById('start-btn');
        startBtn.removeAttribute('hidden');
    }
}

export function hideDirectionDiv() {
    const directionDiv = document.getElementById('direction');
    directionDiv.style.display = 'none';
}

export function renderHoverEffect(placement, callback, shipClass) {
    const userBoard = document.getElementById('user-board');
    placement.forEach(cell => {
        const div = userBoard.querySelector(`[data-cell="${cell[0]},${cell[1]}"]`);
        callback(div, shipClass);
    });
}

export function addClass(element, className) {
    element.classList.add(className);
}

export function removeClass(element, className) {
    element.classList.remove(className);
}