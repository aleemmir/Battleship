import { Player } from "../models/player.js";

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
            renderPlacedShips(player, board, ships);
        });
    });
}
// Helper for select ships
function removeSelect(ships) {
     ships.forEach(ship => {
        // Update data-selected attribute to be false
        ship.setAttribute('data-selected', false);
        // Remove selected class from all cells (ship's children)
        ship.childNodes.forEach(cell => cell.classList.remove('selected'));
    });
}

function renderPlacedShips(player, board, ships) {
    // get selected ship and its length
    let selectedShip = document.querySelector('[data-selected=true]');
    let shipLength = Number(selectedShip.getAttribute('data-length'));
    let dir = [0, 1]; // Default to [0, 1]
    let lastPlacement = null; // track the last rendered hover

    // toggle direction if 'a' or 'd' is pressed
    const keyHandler = (e) => {
        const keys = ['a', 'w', 's', 'd'];
        if (keys.includes(e.key)) {
            dir = changeDirection(e.key);
        }
    };
    document.addEventListener('keydown', keyHandler);
    console.log(dir);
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
            document.removeEventListener('keydown', mouseenter);
            cellHandlers.forEach(({ cell, mouseenter, mouseleave, click}) => {
                cell.removeEventListener('mouseenter', mouseenter);
                cell.removeEventListener('mouseleave', mouseleave);
                cell.removeEventListener('click', click);
            });
        }
        // Add back event listeners for new cell;
        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    });
}

function renderHoverEffect(placement, callback) {
    placement.forEach(cell => {
        const div = document.querySelector(`[data-cell="${cell[0]},${cell[1]}"]`);
        callback(div, 'selected');
    });
}

function addClass(element, className) {
    element.classList.add(className);
}

function removeClass(element, className) {
    element.classList.remove(className);
}

function changeDirection(key) {
    if (key === 'a')
        return [- 1, 0];
    else if (key === 'w')
        return [0, 1];
    else if (key === 'd')
        return [1, 0];
    else 
        return [0, -1];
}
