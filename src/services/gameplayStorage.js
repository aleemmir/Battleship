import { styleAttack } from "../display/displayGameplay.js";

export function saveGameToLocalStorage(user, computer) {

    const saveUser = (user) => {
        savedUsedAttacks(user, computer);
        saveShipState(user);

        const computerBoard = document.getElementById('computer-board');
        saveAttackedCells(user, computerBoard, 'attacksOnComputerBoard');
    }

    const saveComputer = (computer) => {
        savedUsedAttacks(user, computer);
        saveShipState(computer);

        const userBoard = document.getElementById('user-board');
        saveAttackedCells(computer, userBoard, 'attacksOnUserBoard');
    }
    
    return { saveUser, saveComputer };
}

export function restoreGameFromLocalStorage(user, computer) {
    restoreShipState(user);
    restoreShipState(computer);
    restoreUsedAttacks(user, computer);

    const computerBoard = document.getElementById('computer-board');
    restoreAttackedCells(user, computerBoard, 'attacksOnComputerBoard');

    const userBoard = document.getElementById('user-board');
    restoreAttackedCells(computer, userBoard, 'attacksOnUserBoard');
}

// Used Attacks

function savedUsedAttacks(user, computer) {
    const userAttacks = user.gameBoard.usedAttacks;
    const computerAttacks = computer.gameBoard.usedAttacks;
    
    // Only need to check userAttacks since we have another check to do a computer moves if pages reloads mid setTimeout during computer move
    if (userAttacks.length > 0) {
        localStorage.setItem('usedAttacks', JSON.stringify({
            user: userAttacks,
            computer: computerAttacks
        }));
    }
}

function restoreUsedAttacks(user, computer) {
    const saved = JSON.parse(localStorage.getItem('usedAttacks'));
    if (!saved) return;

    user.gameBoard.usedAttacks = saved.user;
    computer.gameBoard.usedAttacks = saved.computer;
}

// Ship Hit State

function saveShipState(player) {
    const state = player.gameBoard.ships.map(ship => ({
        id: ship.id,
        hitCount: ship.hitCount
    }));
    localStorage.setItem('userShipState',  JSON.stringify(state));
}

function restoreShipState(player) {
    const saved = JSON.parse(localStorage.getItem('userShipState'));
    if (!saved) return;

    saved.forEach(({ id, hitCount }) => {
        const ship = player.gameBoard.ships.find(s => s.id === id);
        if (ship) ship.hitCount = hitCount;
    });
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
        const div = board.querySelector(`[data-cell="${cell}"`);
        if (div) div.classList.add(state);
    });
}

export function saveCpuHitMoves(moves) {
    localStorage.setItem('cpuHitMoves', JSON.stringify(moves));
}

export function restoreCpuHitmoves() {
    const moves = JSON.parse(localStorage.getItem('cpuHitMoves'));
    if (!moves) 
        return [];
    return moves;
}

// If user reloads during setTimeout execution

function restoreGameState(user, computer) {
    restoreUsedAttacks(user, computer);

    const userAttacks = user.gameBoard.usedAttacks;
    const computerAttacks = computer.gameBoard.usedAttacks;

    // See if computer's turn was interrupted
    if (userAttacks > computerAttacks) {
        let hitCell = computer.generateComputerAttack();
        while (!hitCell) {
            hitCell = computer,generateComputerAttack();
        }
        const r = hitCell[0];
        const c = hitCell[1];

        const userBoard = document.getElementById('user-board');
        const div = userBoard.querySelector(`[data-cell="${r},${c}"]`);
        styleAttack(user, div, r, c);

        // Save this computer move to local storage
        savedUsedAttacks(user, computer);
    }
}

export function clearSavedGame() {
    [ 'usedAttacks', 'userShipState', 'attacksOnUserBoard', 'attacksOnComputerBoard', 'winner', 'cpuHitMoves'].forEach(key => localStorage.removeItem(key));
}