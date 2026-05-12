export function submitUserName() {
    const form = document.getElementById("username-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userName = document.getElementById("username");
        return userName.value;
    });
}

export function startGame() {
    const userName = submitUserName();
    const user = new Player(userName, "human");
    console.log(user);
}

export function setupGame() {
    selectShip();
    placeShips();
}

function selectShip() {
    const ships = document.querySelectorAll('.ship');
    
    ships.forEach(ship => {
        ship.addEventListener('click', () => {
            // Remove selected from all cells in every ship
            removeStyling(ships);
            // Add selected class to all cells 
            const cells = ship.childNodes
            for (const cell of cells) {
                cell.classList.add('selected');
            }
        });
    });
}
// Helper for select ships
function removeStyling(ships) {
     ships.forEach(ship => {
        ship.childNodes.forEach(cell => cell.classList.remove('selected'));
    });
}

function placeShips() {
    
}

function toggleDirection() {

}