export function displayComputerBoard() {
    const computerDiv = document.getElementById('computer');
    computerDiv.style.display = 'flex';

    const computerBoard = document.getElementById('computer-board');
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const div = document.createElement('div');
            computerBoard.appendChild(div);
            div.setAttribute('data-cell', [i, j]);
            div.setAttribute('data-row', i);
            div.setAttribute('data-col', j);
            div.classList.add('cell');
        }
    }
}