import { styleAttack } from "../display/displayGameplay.js";

export function saveGameToLocalStorage(user, computer) {

    const saveUser = (user) => {
        saveMoves(user, computer);
        saveShipState(user);

        const computerBoard = document.getElementById('computer-board');
        saveAttackedCells(user, computerBoard, 'attacksOnComputerBoard');
    }

    const saveComputer = (computer) => {
        saveMoves(user, computer);
        saveShipState(computer);

        const userBoard = document.getElementById('user-board');
        saveAttackedCells(computer, userBoard, 'attacksOnUserBoard');
    }
    
    return { saveUser, saveComputer };
}

export function restoreGameFromLocalStorage(user, computer) {
    restoreShipState(user);
    restoreShipState(computer);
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

// Ship Hit State

function saveShipState(player) {
    const key = `${player.name}ShipState`;
    const state = player.gameBoard.ships.map(ship => ({
        id: ship.id,
        hitCount: ship.hitCount
    }));
    localStorage.setItem('setItem',  JSON.stringify(state));
}

function restoreShipState(player) {
    const key = `${player.name}ShipState`;
    const saved = JSON.parse(localStorage.getItem(key));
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
        const div = board.querySelector(`[data-cell="${cell}"]`);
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