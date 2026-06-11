import { removeShipDisplay, clearBoard, renderStartBtn, hideDirectionDiv, renderHoverEffect, addClass, removeClass } from "../display/displayPlacedShips.js";
import { saveUsersBoard, restoreUsersBoard } from "../services/userBoardStorage.js";
import { saveComputersBoard, restoreComputersBoard } from "../services/cpuBoardStorage.js";
import { saveSetupDisplay, restoreSetupDisplay, removeSetupDisplay } from "../services/setupStorage.js";

export function setupGame(user) {
    const board = document.getElementById('user-board');
    const ships = document.querySelectorAll('.ship');

    const clearBtn = document.getElementById('clear-btn');
    clearBtn.addEventListener('click', () => {
        removeSetupDisplay();
        console.log(localStorage);
    });

    let placements = []; // Store ship placements for local storage

    restoreUsersBoard(user);
    restoreSetupDisplay(user);

    const result = isEveryShipPlaced(ships);
    if (result) {
        renderStartBtn(result);
        hideDirectionDiv();
    }
        
    selectShip(user, board, ships, placements);
}

function deselectShips(ships) {
    ships.forEach(ship => {
        ship.setAttribute("data-selected", false);
        removeClass(ship, 'add-filter');
    })
}

function cleanupHandlers(activeCellHandlers) {
    activeCellHandlers.forEach(({ cell, mouseenter, mouseleave, click }) => {
        cell.removeEventListener('mouseenter', mouseenter);
        cell.removeEventListener('mouseleave', mouseleave);
        cell.removeEventListener('click', click);
    });
    activeCellHandlers = [];
}

function selectShip(user, board, ships, placements) {
    let activeCellHandlers = [];

    ships.forEach(ship => {
        ship.addEventListener('click', () => {
            // Remove previous event listeners
            cleanupHandlers(activeCellHandlers);
            // Deselect every ship
            deselectShips(ships);
            // Update current ship to selected
            ship.setAttribute("data-selected", true);
            addClass(ship, 'add-filter');
            // Add selected class to all cells 
            /*
            const cells = ship.childNodes
            for (const cell of cells) {
                cell.classList.add('selected');
            }
            */
            const dir = getCurrentDirection();
            activeCellHandlers = renderPlacedShips(user, board, ships, ship, dir, placements);
        });
    });
}

function renderPlacedShips(user, board, ships, ship, dir, placements) {
    // get selected ship and its length
    let selectedShip = document.querySelector('[data-selected=true]');
    let shipLength = Number(selectedShip.getAttribute('data-length'));
    let lastPlacement = null; // track the last rendered hover
    const cellHandlers = [];

    let shipClass = selectedShip.className;
    shipClass = shipClass.slice(5).replace(' add-filter', '');

    // Add of hover effect
    board.querySelectorAll('div').forEach(cell => {
        const mouseenter = () => {
            const row = Number(cell.getAttribute('data-row'));
            const col = Number(cell.getAttribute('data-col'));
            const validCells = user.gameBoard.validatePlacement(shipLength, row, col, dir[0], dir[1]);
            if (!validCells) return;
            lastPlacement = validCells;
            renderHoverEffect(validCells, addClass, shipClass);
        }

        const mouseleave = () => {
            if (!lastPlacement) return;
            renderHoverEffect(lastPlacement, removeClass, shipClass);
            lastPlacement = null;
        }

        const click = () => {
            const row = Number(cell.getAttribute('data-row'));
            const col = Number(cell.getAttribute('data-col'));
            const placed = user.gameBoard.placeShips(shipLength, row, col, dir[0], dir[1]);
            if (!placed) return;

            // Mark current ship as placed and check if every ship is placed
            ship.setAttribute('data-placed', true);
            const result = isEveryShipPlaced(ships);
            if (result) {
                const startBtn = document.getElementById('start-btn');
                startBtn.removeAttribute('hidden');
                hideDirectionDiv();
            }

            saveUsersBoard(user);
            saveSetupDisplay(user);
            
            // Clean up all event listeners once the ship is placed
            cellHandlers.forEach(({ cell, mouseenter, mouseleave, click}) => {
                cell.removeEventListener('mouseenter', mouseenter);
                cell.removeEventListener('mouseleave', mouseleave);
                cell.removeEventListener('click', click);
            });
            removeShipDisplay(ship);
        }
        
        // Add back event listeners for new cell;
        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    });

    return cellHandlers;
}

function isEveryShipPlaced(ships) {
    for (let i = 0; i < ships.length; i++) {
        if (ships[i].dataset.placed === "false") {
            return false;
        }
    }
    return true;
} 

// Helper for select ships
function getCurrentDirection() {
    const selected = document.querySelector('input[name="direction"]:checked');
    if (selected.value === '[0, 1]') return [0, 1];
    if (selected.value === '[1, 0]') return [1, 0];
}

export function placeComputerShips(computer) {
    // Only generate board if 'computerBoard' does not exist in local storage
    const computerBoard = localStorage.getItem('computerBoard');

    if (computerBoard !== null) {
        restoreComputersBoard(computer);
    } else {
        computer.generateComputerBoard();
        saveComputersBoard(computer);
    }
}

/* placements.push({ length: shipLength, startRow: row, startCol: col, rowDir: dir[0], colDir: dir[1], id: placed.id }); */