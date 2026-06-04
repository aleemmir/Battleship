import { Ship } from "./ship.js";

export class Gameboard {
    constructor (size = 10) {
        this.size = size;
        // Create a 2D 10 x 10 filled with null
        this.grid = Array.from({ length: size}, () => Array(size).fill(null));
        this.ships = [];
        this.attackedCells = [];
        this.moves = []; // Used to track cpu moves
        this.cpuHunt = []; // Checkerboard hunt pattern for cpu
        this.generateMoves();
        this.generateCpuHunt();
    }
 
    generateMoves() {
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                this.moves.push(`${i},${j}`);
            }
        }
    }

    generateCpuHunt() {
        const randStart = Math.floor(Math.random() * 2);
        for (let i = 0; i < 10; i++) {
            for (let j = (i + randStart) % 2; j < 10; j+=2) {
                this.cpuHunt.push(`${i},${j}`);
            }
        }
    }

    validatePlacement(length, startRow, startCol, rowDir, colDir) {
        // Validate all cells
        const cells = [];
        for (let i = 0; i < length; i++) {
            // Move to next position based on given direction
            let r = startRow + (i * rowDir); 
            let c = startCol + (i * colDir);
            // Ensure we are inside the grid and cell is not occupied
            if (r < 0 || r >= this.size || c < 0 || c >= this.size) return null;
            if (this.grid[r][c] !== null) return null;
            cells.push([r, c]);
        }
        return cells;
    }

    // Allows users to place ships
    placeShips(length, startRow, startCol, rowDir, colDir) {
        const cells = this.validatePlacement(length, startRow, startCol, rowDir, colDir);
        if (!cells) return null;

        let ship = new Ship(length);
        cells.forEach(([r, c]) => (this.grid[r][c] = ship));
        // add ship to ships Array
        this.ships.push(ship);
        return ship;
    }
    
    receiveAttack(row, col) {
        const ship = this.grid[row][col];
        if (ship) {
            ship.hit();
        }
        this.attackedCells.push(`${row},${col}`); // Refering to opponent's board
    }

    clearGrid() {
        // Clear ships Array
        this.ships = [];
        // Clear board
        this.grid.forEach(row => row.fill(null));
    }
}