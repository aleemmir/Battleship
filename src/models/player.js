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
    // Release the battle ships
    releaseShip(length, startRow, startCol, rowDir, colDir) {
        this.gameBoard.placeShips(length, startRow, startCol, rowDir, colDir);
    }
    undoLastShip() {
        return this.gameBoard.undoLastPlacement();
    }
    // Attack
    attackShip(row, col) {
        return this.opponent.gameBoard.recieveAttack(row, col);
    }
    // check winner
    youWin() {
        return this.opponent.gameBoard.ships.every(ship => ship.isSunk());
    }
    // generate computer attack
}

