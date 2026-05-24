import { renderComputerShips } from "../display/displayGameplay.js";
import { saveComputersBoardSetup, restoreComputersBoardSetup } from "../services/gameplayStorage.js";

export function playGame(user, computer) {
    user.setOppenent(computer);
    computer.setOppenent(user);

    placeAttack(user, computer);
}

export function placeComputerShips(computer) {
    // Only generate board if 'computerBoard' does not exist in local storage
    const computerBoard = localStorage.getItem('computerBoard');

    if (computerBoard !== null) {
        restoreComputersBoardSetup(computer);
    } else {
        computer.generateComputerBoard();
        saveComputersBoardSetup(computer);
    }
}

function placeAttack(user, computer) {
    const computerBoard = document.getElementById('computer-board');
    const userBoard = document.getElementById('user-board');
    const cellHandlers = [];

    computerBoard.querySelectorAll('div').forEach(cell => {
        const mouseenter = () => {
            cell.style.backgroundColor = 'yellow';
        }

        const mouseleave = () => {
            cell.style.backgroundColor = 'white';
        }

        const click = () => {
            const r = Number(cell.getAttribute('data-row'));
            const c = Number(cell.getAttribute('data-col'));
            
            user.attackShip(r, c);
            // Style based on hit or miss
            if (computer.gameBoard.grid[r][c] !== null)
                cell.style.backgroundColor = 'lime';
            else
                cell.style.backgroundColor = 'red';

            // Style when ship is sunk
            //if (computer.gameBoard.grid[r][c].isSunk())
                //styleSunkenShip(computer, r, c);

            // Computer attacking user
            setTimeout(() => {
                 const hitCell = computer.generateComputerAttack();
                const hitRow = hitCell[0];
                const hitCol = hitCell[1];

                const div = userBoard.querySelector(`[data-cell="${hitRow},${hitCol}"]`);
                console.log(div);

                if (user.gameBoard.grid[hitRow][hitCol] !== null) 
                    div.style.backgroundColor = 'lime';
                else
                    div.style.backgroundColor = 'red';
            }, 800);

           
        }

        //cell.addEventListener('mouseenter', mouseenter);
        //cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, click });
    })
}

function styleAttack() {

}

export function styleSunkenShip(computer, r, c) {
    const ships = computer.gameBoard.ships;
}

