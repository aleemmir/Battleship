class Ship {
    constructor(length, hitCount) {
        this.length = length;
        this.hitCount = hitCount
        this.sunk = false;
    }
    hit() {
        this.hitCount++;
    }
    isSunk() {
        if (this.hitCount === this.length) {
            this.sunk = true;
            return this.sunk;
        }
        return this.sunk // default value is false;
    }
}

class Gameboard {
    constructor (size = 10) {
        this.size = size;
        // Create a 2D 10 x 10 filled with null
        this.grid = Array.from({ length: size}, () => Array(size).fill(null));
        this.ships = [];
        this.missedAttacks = [];
    }
    // Allows users to place ships
    placeShips(length, startRow, startCol, rowDir, colDir) {
        let ship = new Ship(length, 0);
        for (let i = 0; i < length; i++) {
            // Move to next position based on given direction
            startRow += rowDir;
            startCol += colDir;
            // Ensure we are inside the grid and cell is not occupied
            if (this.isCellValid(startRow, startCol) && this.grid[startRow][startCol] === null) {
                // 0 represents cell is occupied 
                this.grid[startRow][startCol] === 0;
            } else {
                break;
            }
        }
    }
    isCellValid(startRow, startCol) {
        if (startRow >= 0 && startRow < this.grid.length && startCol >= 0 && startCol < this.grid[0].length) {
            return true;
        } else {
            return false;
        }
    }
}