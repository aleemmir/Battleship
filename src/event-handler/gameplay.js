import { displayGame, styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveGameToLocalStorage, restoreGameFromLocalStorage, clearSavedGame } from "../services/gameplayStorage.js";
import { displayWinner } from "../display/displayWinner.js";
import { addClass, removeClass } from '../display/displayPlacedShips.js'
import { placeComputerShips } from "./placeShips.js";

export function playGame(user, computer) {
    placeComputerShips(computer);

    user.setOppenent(computer);
    computer.setOppenent(user);

    restoreGameFromLocalStorage(user, computer);
    console.log(localStorage);

    placeAttack(user, computer);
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

            styleHover(computer, cell, removeClass);

            // User attacking computer
            const r = Number(cell.getAttribute('data-row'));
            const c = Number(cell.getAttribute('data-col'));

            // Ensure user does not click an already used cell
            if (computer.gameBoard.usedAttacks.includes(`${r},${c}`)) {
                return true;
            }

            user.attackShip(r, c);
            styleAttack(computer, cell, r, c);

            saveGameToLocalStorage(user, computer).saveUser(user);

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

                saveGameToLocalStorage(user, computer).saveComputer(computer);

                isPaused = false;
            },800);

            saveGameToLocalStorage(user, computer);
        }

        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    })
}