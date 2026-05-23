import { renderComputerShips } from "../display/displayGameplay.js";
import { saveComputersBoardSetup, restoreComputersBoardSetup } from "../services/gameplayStorage.js";

export function playGame(user, computer) {
    placeAttack();
}

export function createComputerBoard(computer) {
    // Only generate board if 'computerBoard' does not exist in local storage
    const computerBoard = localStorage.getItem('computerBoard');

    if (computerBoard !== null) {
        restoreComputersBoardSetup(computer);
    } else {
        computer.generateComputerBoard();
        saveComputersBoardSetup(computer);
    }
}

function placeAttack() {
    const computerBoard = document.getElementById('computer-board');

    computerBoard.querySelectorAll('div').forEach(div => {
        div.addEventListener('mouseenter', () => {
            div.style.backgroundColor = 'yellow';
        });
    })
}