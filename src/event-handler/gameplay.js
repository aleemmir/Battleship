import { displayGame, styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveGameToLocalStorage, restoreGameFromLocalStorage, saveCpuHitMoves, restoreCpuHitmoves, saveTurn, restoreTurn } from "../services/gameplayStorage.js";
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

    // Finish cpu turn if page refreshed before set timeout executed
    if (restoreTurn() === 'computer') {
        computerMove(user, computer, null);
    }

    placeAttack(user, computer);
}

function placeAttack(user, computer) {
    const computerBoard = document.getElementById('computer-board');
    let isPaused = false;

    computerBoard.querySelectorAll('div').forEach(cell => {

        const mouseenter = () => {
            if (isPaused) return;
            styleHover(computer, cell, addClass);
        }

        const mouseleave = () => {
            if (isPaused) return;
            styleHover(computer, cell, removeClass);
        }

        const click = () => {
            // User attacking computer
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
                returnl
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
    let cpuHitMoves = restoreCpuHitmoves();

    let hitCell = computer.generateComputerAttack(cpuHitMoves);
    const hitRow = hitCell[0];
    const hitCol = hitCell[1];

    const div = userBoard.querySelector(`[data-cell="${hitRow},${hitCol}"]`);

    if (user.gameBoard.grid[hitRow][hitCol] !== null) {
        cpuHitMoves = computer.getCellsAfterHit(cpuHitMoves, hitRow, hitCol);
    }

    saveCpuHitMoves(cpuHitMoves);
    saveGameToLocalStorage(user, computer).saveComputer(computer);

    saveTurn('user') // Turn is now user's after cpu's turn finishes

    const computerWinner = determineWinner(user, computer);
    if (computerWinner) {
        saveWinner(computerWinner);
        displayWinner(computerWinner);
        winnerDialog();
    }

    styleAttack(user, div, hitRow, hitCol, 'user-board');

    if (turnIsPaused) turnIsPaused(false);;
}