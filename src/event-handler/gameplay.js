import { displayGame, styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveGameToLocalStorage, restoreGameFromLocalStorage, saveTurn, restoreTurn, saveCpuNextMoves, restoreCpuNextmoves, saveCpuActiveHits, restoreCpuActiveHits } from "../services/gameplayStorage.js";
import { saveUsersBoard, restoreUsersBoard } from "../services/userBoardStorage.js";
import { saveComputersBoard, restoreComputersBoard } from "../services/cpuBoardStorage.js";
import { displayWinner } from "../display/displayWinner.js";
import { addClass, removeClass } from '../display/displayPlacedShips.js'
import { placeComputerShips } from "./placeShips.js";
import { isGameOver, restoreAndDisplayWinner, determineWinner, winnerDialog } from "./winnerDialog.js";
import { saveWinner, restoreWinner } from "../services/winnerStorage.js";

function reset() {
    ['attacks', 'attacksOnComputerBoard', 'attacksOnUserBoard', 'computerMoves', 'cpuActiveMoves', 'cpuHitMoves', 'cpuHunt', 'currentTurn', 'selectedCells'].forEach(key => {
        localStorage.removeItem(key);
    });
}

export function playGame(user, computer) {
    placeComputerShips(computer);
    
    restoreUsersBoard(user);
    restoreComputersBoard(computer);
    restoreGameFromLocalStorage(user, computer);
    restoreAndDisplayWinner();

    localStorage.removeItem('cpuActiveHits');
    localStorage.removeItem('cpuNextMoves');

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
            styleHover(user, cell, addClass);
        }

        const mouseleave = () => {
            if (isPaused) return;
            styleHover(user, cell, removeClass);
        }

        const click = () => {
            // User attacking computer
            if (isPaused) return;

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
            //saveComputersBoard(computer);
            //saveGameToLocalStorage(user, computer).saveUser(user);

            const userWinner = determineWinner(user, computer);
            if (userWinner) {
                saveWinner(userWinner);
                displayWinner(userWinner);
                winnerDialog();
                return;
            }

            //saveTurn('computer'); // Turn is now cpu's after user's turn finishes
            isPaused = true;

            // Computer attacking user
            setTimeout(() => {
                computerMove(user, computer, (result) => { isPaused = result; })
            },0);
        }

        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);
    })
}

function computerMove(user, computer, turnIsPaused) {
    const userBoard = document.getElementById('user-board');
    let cpuNextMoves = restoreCpuNextmoves();
    let cpuActiveHits = restoreCpuActiveHits();

    let hitCell = computer.generateComputerAttack(cpuNextMoves, cpuActiveHits);
    const r = hitCell[0];
    const c = hitCell[1];

    const div = userBoard.querySelector(`[data-cell="${r},${c}"]`);
    styleAttack(computer, div, r, c, 'user-board');

    if (computer.opponent.gameBoard.grid[r][c] !== null) {
        const targetShip = computer.opponent.gameBoard.grid[r][c];

        cpuActiveHits.push({
            coordinates: `${r},${c}`,
        });

        cpuNextMoves = computer.determineCellsAfterHit(cpuNextMoves, cpuActiveHits, r, c);
    }

    // Check if computer reaches dead end with active hits left
    if (cpuActiveHits.length > 0 && cpuNextMoves.length === 0) {
        cpuNextMoves = computer.changeDirection(cpuNextMoves, cpuActiveHits);
    }

    // Clear cpuActiveHits and cpuNextMoves if all hit cells are sunk
    if (cpuActiveHits.length > 0) {
        const result = computer.removeSunkenData(cpuActiveHits, cpuNextMoves);
        cpuActiveHits = result.cpuActiveHits;
        cpuNextMoves = result.cpuNextMoves;
    }
    
    saveCpuNextMoves(cpuNextMoves);
    saveCpuActiveHits(cpuActiveHits);
    //saveUsersBoard(user);
    //saveGameToLocalStorage(user, computer).saveComputer(computer);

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