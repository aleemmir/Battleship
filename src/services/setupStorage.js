export function saveSelectedCells() {
    const board = document.getElementById('initial-board');
    const selected = [...board.querySelectorAll('.selected')].map(div => div.dataset.cell);
    if (selected.length > 0) 
        localStorage.setItem('selectedCells', JSON.stringify(selected));
}

export function restoreSelectedCells() {
    const savedCells = JSON.parse(localStorage.getItem('selectedCells'));
    savedCells.forEach(cell => {
        const div = document.querySelector(`[data-cell="${cell}"]`);
        if (div)
            div.classList.add('selected');
    });
}

export function removeSelectedCells() {
    localStorage.removeItem('selectedCells');
}