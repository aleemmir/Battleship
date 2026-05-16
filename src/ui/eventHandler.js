import { Player } from "../models/player.js";
import { clearBoard, renderHoverEffect, addClass, removeClass } from "./display.js";

export function submitUserName() {
    const form = document.getElementById("username-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userName = document.getElementById("username");
        return userName.value;
    });
}

export function startGame() {
    const userName = submitUserName();
    const user = new Player(userName, "human");
    console.log(user);
}

export function setupGame() {
    const userName = 'Steve';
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
            // Remove selected from all cells in every ship
            removeSelect(ships);
            // Update current ship to selected
            ship.setAttribute("data-selected", true);
            // Add selected class to all cells 
            const cells = ship.childNodes
            for (const cell of cells) {
                cell.classList.add('selected');
            }
            const dir = getCurrentDirection();
            renderPlacedShips(player, board, ships, dir);
        });
    });
}

// Helper for select ships
function removeSelect(ships) {
     ships.forEach(ship => {
        if (ship.dataset.selected === 'true') {
            // Update data-selected attribute to be false
            ship.setAttribute('data-selected', false);
            // Remove selected class from all cells (ship's children)
            ship.childNodes.forEach(cell => cell.classList.remove('selected'));
        }
    });
}

// Helper for select ships
function getCurrentDirection() {
    const selected = document.querySelector('input[name="direction"]:checked');
    if (selected.value === '[0, 1]') return [0, 1];
    if (selected.value === '[1, 0]') return [1, 0];
}

function removeShip() {

}

function renderPlacedShips(player, board, ships, dir) {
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

            // Clean up all event listeners once the ship is placed
            cellHandlers.forEach(({ cell, mouseenter, mouseleave, click}) => {
                cell.removeEventListener('mouseenter', mouseenter);
                cell.removeEventListener('mouseleave', mouseleave);
                cell.removeEventListener('click', click);
                removeSelect(ships);
            });
        }
        // Add back event listeners for new cell;
        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    });
}




