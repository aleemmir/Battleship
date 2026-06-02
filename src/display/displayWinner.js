export function showRestartBtn() {
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.style.removeProperty('display');
} 

export function displayWinner(name) {
    const dialog = document.getElementById('result-dialog');
    setTimeout(() => {
        displayDialogue(dialog);
        showWinner(name);
    }, 2000);
}

function showWinner(name) {
    const winnerDisplay = document.getElementById('winner');
    winnerDisplay.textContent = `${name} Wins`;
}

function displayDialogue(dialog) {
    dialog.showModal();
}

