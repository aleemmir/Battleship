import { renderComputerShips, styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveComputersBoardSetup, restoreComputersBoardSetup } from "../services/setupStorage.js";
import { displayWinner } from "../display/displayWinner.js";
import { addClass, removeClass } from '../display/displaySetup.js'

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
        console.log(computer);
    } else {
        computer.generateComputerBoard();
        saveComputersBoardSetup(computer);
    }
}

function isGameOver(user, computer) {
    if (computer.youWin() || user.youWin()) 
        return true;
}

function placeAttack(user, computer) {
    const computerBoard = document.getElementById('computer-board');
    const userBoard = document.getElementById('user-board');
    const cellHandlers = [];
    let isPaused = false;

    computerBoard.querySelectorAll('div').forEach(cell => {
        if (isGameOver(user, computer)) return;

        const mouseenter = () => {
            if (isPaused) return;
            styleHover(computer, cell, addClass);
        }

        const mouseleave = () => {
            if (isPaused) return;
            styleHover(computer, cell, removeClass);
        }

        const click = () => {
            if (isPaused) return;

            // User attacking computer
            const r = Number(cell.getAttribute('data-row'));
            const c = Number(cell.getAttribute('data-col'));

            // Ensure user does not click an already used cell
            if (computer.gameBoard.usedAttacks.includes(`${r},${c}`)) {
                return true;
            }

            user.attackShip(r, c);
            styleAttack(computer, cell, r, c);

            isPaused = true;

            // If user wins return before running computer move
            if (user.youWin()) return;

            // Computer attacking user
            setTimeout(() => {

                let hitCell = computer.generateComputerAttack();

                while (!hitCell) {
                    console.log('hi');
                    hitCell = computer.generateComputerAttack();
                }

                const hitRow = hitCell[0];
                const hitCol = hitCell[1];

                const div = userBoard.querySelector(`[data-cell="${hitRow},${hitCol}"]`);

                styleAttack(user, div, hitRow, hitCol);

                isPaused = false;
            },800);
        }

        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    })
}



