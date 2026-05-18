import { Player } from "../models/player.js";
import { displayBoardSetup, removeShipDisplay, clearBoard, renderHoverEffect, addClass, removeClass } from "../display/displaySetup.js";
import { saveSelectedCells } from "../services/setupStorage.js";

export function setupGame(userName) {
    const user = new Player(userName, "human");

    const board = document.getElementById('initial-board');
    const ships = document.querySelectorAll('.ship');

    const clearBtn = document.getElementById('clear-btn');
    clearBtn.addEventListener('click', () => {
        clearBoard(user, board, ships);
    });

    selectShip(user, board, ships);
}

function selectShip(player, board, ships) {
    ships.forEach(ship => {
        ship.addEventListener('click', () => {
            // Update current ship to selected
            ship.setAttribute("data-selected", true);
            // Add selected class to all cells 
            const cells = ship.childNodes
            for (const cell of cells) {
                cell.classList.add('selected');
            }
            const dir = getCurrentDirection();
            renderPlacedShips(player, board, ships, ship, dir);
        });
    });
}

function renderPlacedShips(player, board, ships, ship, dir) {
    // get selected ship and its length
    let selectedShip = document.querySelector('[data-selected=true]');
    let shipLength = Number(selectedShip.getAttribute('data-length'));
    let lastPlacement = null; // track the last rendered hover
    const cellHandlers = [];

    // Add of hover effect
    board.querySelectorAll('div').forEach(cell => {
        const mouseenter = () => {
            const row = Number(cell.getAttribute('data-row'));
            const col = Number(cell.getAttribute('data-col'));
            const placement = player.gameBoard.validatePlacement(shipLength, row, col, dir[0], dir[1]);
            if (!placement) return;
            lastPlacement = placement;
            renderHoverEffect(placement, addClass);
        }

        const mouseleave = () => {
            if (!lastPlacement) return;
            renderHoverEffect(lastPlacement, removeClass);
            lastPlacement = null;
        }

        const click = () => {
            const row = Number(cell.getAttribute('data-row'));
            const col = Number(cell.getAttribute('data-col'));
            const placed = player.gameBoard.placeShips(shipLength, row, col, dir[0], dir[1]);
            if (!placed) return;

            // save ship to local storage
            saveSelectedCells();
            console.log(localStorage);

            // Mark current ship as placed and check if every ship is placed
            ship.setAttribute('data-placed', true);
            const result = isEveryShipPlaced(ships);
            if (result) {
                const startBtn = document.getElementById('start-btn');
                startBtn.removeAttribute('hidden');
            }

            // Clean up all event listeners once the ship is placed
            cellHandlers.forEach(({ cell, mouseenter, mouseleave, click}) => {
                cell.removeEventListener('mouseenter', mouseenter);
                cell.removeEventListener('mouseleave', mouseleave);
                cell.removeEventListener('click', click);
                removeShipDisplay(ship);
            });
        }
        
        // Add back event listeners for new cell;
        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    });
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