import { showRestartBtn, displayWinner } from "../display/displayWinner.js";
import { restoreWinner } from "../services/winnerStorage.js";

export function isGameOver(user, computer) {
    if (user.youWin() || computer.youWin()) {
        return true;
    }
    return false;
}

export function restoreAndDisplayWinner() {
    const winner = restoreWinner();
    if (winner) displayWinner(winner);
}

export function determineWinner(user, computer) {
    if (user.youWin()) return user.name;
    if (computer.youWin()) return computer.name;
    return null;
}

export function winnerDialog() {
    const dialog = document.getElementById('result-dialog');

    const cancelBtn = document.getElementById('cancel-btn');
    cancelBtn.addEventListener('click', () => {
        dialog.close();
        showRestartBtn();
    })

    const playAgainBtn = document.getElementById('play-again-btn');
    playAgainBtn.addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    }) 

    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });
}

