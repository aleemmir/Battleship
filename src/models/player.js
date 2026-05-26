import { Gameboard } from "./gameboard.js";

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
        return [5, 4, 3, 3, 2];
    }
    // Release the battle ships
    releaseShip(length, startRow, startCol, rowDir, colDir) {
        this.gameBoard.placeShips(length, startRow, startCol, rowDir, colDir);
    }
    // Attack
    attackShip(row, col) {
        return this.opponent.gameBoard.receiveAttack(row, col);
    }
    // check winner
    youWin() {
        return this.opponent.gameBoard.ships.every(ship => ship.isSunk());
    }
    // generate computer attack
    generateComputerAttack() {
        const randomRow = Math.floor(Math.random() * 10);
        const randomCol = Math.floor(Math.random() * 10);

        return this.verifyAttack(randomRow, randomCol);
    }
    cpuAttackAfterHit(r, c) {
        // Get cells around hit cell
        const cells = [[r-1, c], [r+1, c], [r, c-1], [r, c+1]];
        const nextTarget = cells[Math.floor(Math.random() * cells.length)];

        return this.verifyAttack(nextTarget[0], nextTarget[1]);
    }
    verifyAttack(r, c) {
        const usedMoves = this.opponent.gameBoard.usedAttacks;
        if (usedMoves.includes(`${r},${c}`)) {
            console.log('true');
            return false;
        }
    
        this.opponent.gameBoard.receiveAttack(r, c);
        return [r, c];
    }

    // Generate Computer board
    generateComputerBoard() {
        const shipLengths = this.ships();

        shipLengths.forEach(shipLength => {
            let placed = false;

            while (!placed) {
                let startRow = Math.floor(Math.random() * 10);
                let startCol = Math.floor(Math.random() * 10);
                let dir = Math.random() < 0.5 ? [1, 0] : [0, 1];

                const ship = this.gameBoard.placeShips(shipLength, startRow, startCol, dir[0], dir[1]);
                if (ship) placed = true;
            }
        });
    }
}

// generate computer attack

