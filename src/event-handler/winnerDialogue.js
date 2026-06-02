import { displayWinner } from "../display/displayWinner.js";
import { restoreWinner } from "../services/winnerStorage.js";

export function isGameOver(user, computer) {
    if (user.youWin() || computer.youWin())
        return true;
    return false;
}

export function getWinner() {
    const winner = restoreWinner();
    displayWinner(winner);
}

function determineWinner(user, computer) {
    if (user.youWin()) return user.name;
    if (computer.youWin()) return computer.name;
}