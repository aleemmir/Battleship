import { renderComputerShips, styleHover, styleAttack } from "../display/displayGameplay.js";
import { saveComputersBoardSetup, restoreComputersBoardSetup } from "../services/gameplayStorage.js";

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
    } else {
        computer.generateComputerBoard();
        saveComputersBoardSetup(computer);
    }
}


function placeAttack(user, computer) {
    const computerBoard = document.getElementById('computer-board');
    const userBoard = document.getElementById('user-board');
    const cellHandlers = [];
    
     if (computer.youWin() || user.youWin()) return true;

    computerBoard.querySelectorAll('div').forEach(cell => {
        const mouseenter = () => {
            styleHover(computer, cell, 'deepSkyBlue');
        }

        const mouseleave = () => {
            styleHover(computer, cell, 'white');
        }

        const click = () => {
            // User attacking computer
            const r = Number(cell.getAttribute('data-row'));
            const c = Number(cell.getAttribute('data-col'));

            // Ensure user does not click an already used cell
            if (computer.gameBoard.usedAttacks.includes(`${r},${c}`)) {
                return true;
            }

            user.attackShip(r, c);
            styleAttack(computer, cell, r, c);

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
            },);
        }

        cell.addEventListener('mouseenter', mouseenter);
        cell.addEventListener('mouseleave', mouseleave);
        cell.addEventListener('click', click);

        cellHandlers.push({ cell, mouseenter, mouseleave, click });
    })
}



