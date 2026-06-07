import { styleAttack } from "../display/displayGameplay.js";

export function saveGameToLocalStorage(user, computer) {

    const saveUser = (user) => {
        saveMoves(user, computer);
        const computerBoard = document.getElementById('computer-board');
        saveAttackedCells(user, computerBoard, 'attacksOnComputerBoard');
    }

    const saveComputer = (computer) => {
        saveMoves(user, computer);
        const userBoard = document.getElementById('user-board');
        saveAttackedCells(computer, userBoard, 'attacksOnUserBoard');
    }
    
    return { saveUser, saveComputer };
}

export function restoreGameFromLocalStorage(user, computer) {
    restoreMoves(user, computer);
    const userBoard = document.getElementById('user-board');
    const computerBoard = document.getElementById('computer-board');
    restoreAttackedCells(user, computerBoard, 'attacksOnComputerBoard');
    restoreAttackedCells(computer, userBoard, 'attacksOnUserBoard');
}

// Turn tracking


export function saveTurn(turn) {
    localStorage.setItem('currentTurn', turn);
}

export function restoreTurn() {
    return localStorage.getItem('currentTurn') ?? 'user';
}

// Save moves

function saveMoves(user, computer) {
    const userAttacks = user.opponent.gameBoard.attackedCells;
    const computerAttacks = computer.opponent.gameBoard.attackedCells;
    if (userAttacks.length > 0) {
        localStorage.setItem('attacks', JSON.stringify({
            user: userAttacks,
            computer: computerAttacks
        }));
    }

    const computerMoves = computer.gameBoard.moves;
    localStorage.setItem('computerMoves', JSON.stringify(computerMoves));

    const computerHunt = computer.gameBoard.cpuHunt;
    localStorage.setItem('cpuHunt', JSON.stringify(computerHunt));
}

function restoreMoves(user, computer) {
    const saved = JSON.parse(localStorage.getItem('attacks'));
    if (!saved) return; 
    user.opponent.gameBoard.attackedCells = saved.user;
    computer.opponent.gameBoard.attackedCells = saved.computer;

    const computerMoves = JSON.parse(localStorage.getItem('computerMoves'));
    computer.gameBoard.moves = computerMoves;

    const computerHunt = JSON.parse(localStorage.getItem('cpuHunt'));
    computer.gameBoard.cpuHunt = computerHunt;
}

// Attacked Cells

function saveAttackedCells(player, board, key) {
    const usedAttacks = [...board.querySelectorAll('.hit, .miss, .sunken')].map(cell => ({
        cell: cell.getAttribute('data-cell'),
        state: cell.classList.contains('sunken') ? 'sunken' : cell.classList.contains('hit') ? 'hit' : 'miss'
    }));

    localStorage.setItem(key, JSON.stringify(usedAttacks));
}

function restoreAttackedCells(player, board, key) {
    const attackedCells = JSON.parse(localStorage.getItem(`${key}`));
    if (!attackedCells) return;

    attackedCells.forEach(({ cell, state}) => {
        const div = board.querySelector(`[data-cell="${cell}"]`);
        if (div) div.classList.add(state);
    });
}

// Computer's next moves

export function saveCpuNextMoves(moves) {
    localStorage.setItem('cpuHitMoves', JSON.stringify(moves));
}

export function restoreCpuNextmoves() {
    const moves = JSON.parse(localStorage.getItem('cpuHitMoves'));
    if (!moves) 
        return [];
    return moves;
}

// Computer's active hits

export function saveCpuActiveHits(activeHits) {
    localStorage.setItem('cpuActiveMoves', JSON.stringify(activeHits));
}

export function restoreCpuActiveHits() {
    const moves = JSON.parse(localStorage.getItem('cpuActiveMoves'));
    if (!moves) 
        return [];
    return moves;
}



