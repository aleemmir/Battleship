import { styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveGameToLocalStorage, restoreGameFromLocalStorage, saveTurn, restoreTurn } from "../services/gameplayStorage.js";
import { saveUsersBoard, restoreUsersBoard } from "../services/userBoardStorage.js";
import { saveComputersBoard, restoreComputersBoard } from "../services/cpuBoardStorage.js";
import { displayWinner } from "../display/displayWinner.js";
import { addClass, removeClass } from '../display/displayPlacedShips.js'
import { placeComputerShips } from "./placeShips.js";
import { restoreAndDisplayWinner, determineWinner, winnerDialog } from "./winnerDialog.js";
import { saveWinner } from "../services/winnerStorage.js";
import { restartGame } from "./restart.js";

export function playGame(user, computer) {
    placeComputerShips(computer);
    
    restoreUsersBoard(user);
    restoreComputersBoard(computer);
    restoreGameFromLocalStorage(user, computer);
    restoreAndDisplayWinner();

    // Finish cpu turn if page refreshed before set timeout executed
    if (restoreTurn() === 'computer') {
        computerMove(user, computer, null);
    }

    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', () => {
        restartGame();
    });

    placeAttack(user, computer);
}

function placeAttack(user, computer) {
    const computerBoard = document.getElementById('computer-board');
    let isPaused = false;

    computerBoard.querySelectorAll('div').forEach(cell => {

        const mouseenter = () => {
            if (isPaused) return;
            if (user.youWin()) return;
            styleHover(user, cell, addClass);
        }

        const mouseleave = () => {
            if (isPaused) return;
            if (user.youWin()) return;
            styleHover(user, cell, removeClass);
        }

        const click = () => {
            // User attacking computer
            if (isPaused) return;
            if (user.youWin()) return;

            styleHover(user, cell, removeClass);

            // User attacking computer
            const r = Number(cell.getAttribute('data-row'));
            const c = Number(cell.getAttribute('data-col'));

            // Ensure user does not click an already used cell
            if (user.opponent.gameBoard.attackedCells.includes(`${r},${c}`)) {
                return true;
            }

            user.attackShip(r, c);
            styleAttack(user, cell, r, c, 'computer-board');
            saveComputersBoard(computer);
            saveGameToLocalStorage(user, computer).saveUser(user);

            const userWinner = determineWinner(user, computer);
            if (userWinner) {
                saveWinner(userWinner);
                displayWinner(userWinner);
                winnerDialog();
                cell.removeEventListener('mouseenter', mouseenter);
                cell.removeEventListener('mouseleave', mouseleave);
                cell.removeEventListener('click', click);
                return;
            }

            saveTurn('computer'); // Turn is now cpu's after user's turn finishes
            isPaused = true;

            // Computer attacking user
            setTimeout(() => {
                computerMove(user, computer, (result) => { isPaused = result; })
            },800);
        }

        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);
    })
}

function computerMove(user, computer, turnIsPaused) {
    const userBoard = document.getElementById('user-board');

    let hitCell = computer.generateComputerAttack();
    const r = hitCell[0];
    const c = hitCell[1];

    const div = userBoard.querySelector(`[data-cell="${r},${c}"]`);
    styleAttack(computer, div, r, c, 'user-board');
    saveUsersBoard(user);
    saveGameToLocalStorage(user, computer).saveComputer(computer);

    saveTurn('user') // Turn is now user's after cpu's turn finishes

    const computerWinner = determineWinner(user, computer);
    if (computerWinner) {
        saveWinner(computerWinner);
        displayWinner(computerWinner);
        winnerDialog();
        return;
    }

    if (turnIsPaused) turnIsPaused(false);
}

/*
    
*/