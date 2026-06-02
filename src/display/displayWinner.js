export function displayWinner(name) {
    const dialog = document.getElementById('result-dialog');
    setTimeout(() => {
        displayDialogue(dialog);
        showWinner(name);
    }, 800);
}

function showWinner(name) {
    console.log(name);
    const winnerDisplay = document.getElementById('winner');
    winnerDisplay.textContent = `${name} Wins`;
}

function displayDialogue(dialog) {
    dialog.showModal();
}