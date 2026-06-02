import { displayGame, styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveGameToLocalStorage, restoreGameFromLocalStorage, clearSavedGame, saveCpuHitMoves, restoreCpuHitmoves } from "../services/gameplayStorage.js";
import { displayWinner } from "../display/displayWinner.js";
import { addClass, removeClass } from '../display/displayPlacedShips.js'
import { placeComputerShips } from "./placeShips.js";
import { isGameOver, restoreAndDisplayWinner, determineWinner, winnerDialog } from "./winnerDialog.js";
import { saveWinner, restoreWinner } from "../services/winnerStorage.js";

export function playGame(user, computer) {
    placeComputerShips(computer);

    user.setOppenent(computer);
    computer.setOppenent(user);
    
    restoreGameFromLocalStorage(user, computer);
    restoreAndDisplayWinner();

    placeAttack(user, computer);
}

function placeAttack(user, computer) {
    const computerBoard = document.getElementById('computer-board');
    const userBoard = document.getElementById('user-board');
    let isPaused = false;
    let cpuHitMoves = restoreCpuHitmoves();

    computerBoard.querySelectorAll('div').forEach(cell => {
        //if (isGameOver(user, computer)) return;

        const mouseenter = () => {
            if(isGameOver) return;
            if (isPaused) return;
            styleHover(computer, cell, addClass);
        }

        const mouseleave = () => {
            if(isGameOver) return;
            if (isPaused) return;
            styleHover(computer, cell, removeClass);
        }

        const click = () => {
            if(isGameOver) return;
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
            styleAttack(computer, cell, r, c, 'computer-board');
            saveGameToLocalStorage(user, computer).saveUser(user);

            const userWinner = determineWinner(user, computer);
            if (userWinner) {
                saveWinner(userWinner);
                displayWinner(userWinner);
                winnerDialog();
            }

            isPaused = true;

            // Computer attacking user
            setTimeout(() => {
                let hitCell = computer.generateComputerAttack(cpuHitMoves);
                const hitRow = hitCell[0];
                const hitCol = hitCell[1];

                const div = userBoard.querySelector(`[data-cell="${hitRow},${hitCol}"]`);

                styleAttack(user, div, hitRow, hitCol, 'user-board');

                if (user.gameBoard.grid[hitRow][hitCol] !== null) {
                    cpuHitMoves = computer.getCellsAfterHit(cpuHitMoves, hitRow, hitCol);
                }

                saveCpuHitMoves(cpuHitMoves);
                saveGameToLocalStorage(user, computer).saveComputer(computer);

                const computerWinner = determineWinner(user, computer);
                if (computerWinner) {
                    saveWinner(computerWinner);
                    displayWinner(computerWinner);
                    winnerDialog();
                }

                isPaused = false;
            },0);

            saveGameToLocalStorage(user, computer);
        }

        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);
    })
}