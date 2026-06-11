// Selected Cells

export function saveSetupDisplay(player) {
    saveSelectedCells();
    savePlacedShips();
}

export function restoreSetupDisplay(player) {
    restoreSelectedCells();
    restorePlacedShips();
}

export function removeSetupDisplay() {
    ['placedShips', 'usersBoard', 'fiveStyling', 'fourStyling', 'three-1Styling', 'three-2Styling', 'twoStyling'].forEach(key => {
        localStorage.removeItem(key);
    });
    location.reload();
}

function saveSelectedCells() {
    const userBoard = document.getElementById('user-board');
    const selected = {
        five: [...userBoard.querySelectorAll('.five')].map(div =>               div.dataset.  cell),
        four: [...userBoard.querySelectorAll('.four')].map(div => div.dataset.cell),
        'three-1': [...userBoard.querySelectorAll('.three-1')].map(div => div.dataset.cell),
        'three-2': [...userBoard.querySelectorAll('.three-2')].map(div => div.dataset.cell),
        two: [...userBoard.querySelectorAll('.two')].map(div => div.dataset.cell)
    }
    
    if (selected) {
        const list = ['five', 'four', 'three-1', 'three-2', 'two'];
        for (let i = 0; i < list.length; i++) {
            localStorage.setItem(`${list[i]}Styling`, JSON.stringify(selected[list[i]]));
        }
    }
}

function restoreSelectedCells() {
    const list = ['five', 'four', 'three-1', 'three-2', 'two'];

    for (let i = 0; i < list.length; i++) {
        const savedCells = JSON.parse(localStorage.getItem(`${list[i]}Styling`));
        if (savedCells) {
            savedCells.forEach(cell => {
                const div = document.querySelector(`[data-cell="${cell}"]`);
                if (div)
                    div.classList.add(list[i]);
            });
        }
    }
}

// Placed Ships

function savePlacedShips() {
    const ships = document.getElementById('ships');
    const placedShips = [...ships.querySelectorAll('[data-placed="true"]')].map(div => div.dataset.number);
    if (placedShips.length > 0) 
        localStorage.setItem('placedShips', JSON.stringify(placedShips));
}

function restorePlacedShips() {
    const placedShips = JSON.parse(localStorage.getItem('placedShips'));

    if (placedShips) {
        placedShips.forEach(shipNum => {
            const ship = document.querySelector(`[data-number="${shipNum}"]`);
            if (ship) {
                ship.style.display = 'none';
                ship.dataset.placed = 'true';
            } 
        });
    }
}