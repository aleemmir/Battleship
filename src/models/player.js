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
        return [5, 4, 3, 3, 2];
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
    // Computer Attack algorithm
    generateComputerAttack(cpuNextMoves, cpuActiveHits) {
        const cpuHunt = this.gameBoard.cpuHunt;
        // If hit, guess cells around hit cell
        if (cpuNextMoves.length > 0) {
            return this.cpuAttackAfterHit(cpuNextMoves, cpuActiveHits);
        } else {
            const randomMove = cpuHunt[Math.floor(Math.random() * cpuHunt.length)];
            return this.launchCpuAttack(randomMove, cpuActiveHits);
        } 
    }
    cpuAttackAfterHit(cells, cpuActiveHits) {
        const attack = cells[Math.floor(Math.random() * cells.length)];
        const index = cells.indexOf(attack);
        cells.splice(index, 1);
        return this.launchCpuAttack(attack, cpuActiveHits);
    }
    launchCpuAttack(move, cpuActiveHits) {
        // Convert move string back to array of numbers
        const arr = move.split(',').map(Number);

        // Remove from moves array
        const moves = this.gameBoard.moves;
        const movesIndex = moves.indexOf(move);
        if (movesIndex !== -1) moves.splice(movesIndex, 1);
        
        // Remove from cpuHunt array
        const cpuHunt = this.gameBoard.cpuHunt;
        const cpuHuntIndex = cpuHunt.indexOf(move);
        if (cpuHuntIndex !== -1) cpuHunt.splice(cpuHuntIndex, 1);

        // Add attack to cputActiveHits if it is a hit
        if (this.opponent.gameBoard.grid[arr[0]][arr[1]] !== null) {
            cpuActiveHits.push([arr[0], arr[1]]);
        }

        this.opponent.gameBoard.receiveAttack(arr[0], arr[1]);
        return [arr[0], arr[1]];
    }
    getCellsAfterHit(cpuNextMoves, cpuActiveHits, r, c) {
        // Get cells around hit cell
        const possibleCells = this.determineCells(cpuNextMoves, cpuActiveHits, r, c);

        possibleCells.forEach(cell => {
            if (this.gameBoard.moves.includes(cell)) {
                cpuNextMoves.push(cell);
            }
        });
        return cpuNextMoves;
    }
    determineCells(cpuNextMoves, cpuActiveHits, r, c) {
        let possibleCells = [];
        const board = this.opponent.gameBoard.grid;

        // If cell on right or left is hit, guess along column
        if (board[r][c+1] !== null || board[r][c-1] !== null)
            return possibleCells = [`${r},${c-1}`, `${r},${c+1}`];
        // If cell above or below is hit, guess along row
        if (board[r-1][c] !== null || board[r+1][c] !== null)
            return possibleCells = [`${r-1},${c}`, `${r+1},${c}`];

        return possibleCells = [`${r-1},${c}`, `${r+1},${c}`, `${r},${c-1}`, `${r},${c+1}`];
    }
    isActiveHits(cpuActiveHits) {
        let shipArr = [];
        cpuActiveHits.forEach(hit => {
            const ship = this.opponent.gameBoard.grid[hit[0]][hit[1]];
            // Collect unique ships from hit cells
            if (ship && !shipArr.includes(ship)) {
                shipArr.push(ship)
            }
        })
        return shipArr.every(ship => ship.isSunk());
    }
}


