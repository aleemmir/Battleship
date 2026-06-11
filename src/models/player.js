import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

export class Player {
    constructor (name, type) {
        this.name = name;
        this.type = type;
        this.gameBoard = new Gameboard();
        this.opponent = null;
    }
    setOppenent(player) {
        this.opponent = player;
    }
    ships() {
        const ships = [ { size: 5, className: 'five'},
                        { size: 4, className: 'four'},
                        { size: 3, className: 'three-1'},
                        { size: 3, className: 'three-2'},
                        { size: 2, className: 'two'}]
        return ships;
    }
    // Release the battle ships
    releaseShip(length, startRow, startCol, rowDir, colDir) {
        this.gameBoard.placeShips(length, startRow, startCol, rowDir, colDir);
    }
    // Attack
    attackShip(row, col) {
        this.opponent.gameBoard.attackedCells.push(`${row},${col}`);
        return this.opponent.gameBoard.receiveAttack(row, col);
    }
    // check winner
    youWin() {
        return this.opponent.gameBoard.ships.every(ship => ship.isSunk());
    }
    // Generate Computer board
    generateComputerBoard() {
        const shipsObj = this.ships();

        shipsObj.forEach(shipObj => {
            let placed = false;

            while (!placed) {
                let startRow = Math.floor(Math.random() * 10);
                let startCol = Math.floor(Math.random() * 10);
                let dir = Math.random() < 0.5 ? [1, 0] : [0, 1];

                const ship = this.gameBoard.placeShips(shipObj.size, startRow, startCol, dir[0], dir[1]);
                if (ship) placed = true;
            }
        });
    }
    // Computer Attack algorithm
    generateComputerAttack() {
        const moves = this.gameBoard.moves;
        const randomMove = moves[Math.floor(Math.random() * moves.length)];
        return this.launchCpuAttack(randomMove);
    }
    launchCpuAttack(move) {
        const arr = move.split(',').map(Number);
        const r = arr[0];
        const c = arr[1];
        // Remove from moves array
        const moves = this.gameBoard.moves;
        const movesIndex = moves.indexOf(move);
        if (movesIndex !== -1) moves.splice(movesIndex, 1);

        this.opponent.gameBoard.receiveAttack(r, c);
        return [r, c];
    }
}


