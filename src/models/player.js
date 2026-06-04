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
    generateComputerAttack(cpuHitMoves) {
        const cpuHunt = this.gameBoard.cpuHunt;
        // If hit, guess cells around hit cell
        if (cpuHitMoves.length > 0) {
            return this.cpuAttackAfterHit(cpuHitMoves);
        } else {
            const randomMove = cpuHunt[Math.floor(Math.random() * cpuHunt.length)];
            return this.launchCpuAttack(randomMove);
        } 
    }
    cpuAttackAfterHit(cells) {
        const attack = cells[Math.floor(Math.random() * cells.length)];
        const index = cells.indexOf(attack);
        cells.splice(index, 1);
        return this.launchCpuAttack(attack);
    }
    launchCpuAttack(move) {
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


        this.opponent.gameBoard.receiveAttack(arr[0], arr[1]);
        return [arr[0], arr[1]];
    }
    getCellsAfterHit(cpuHitMoves, r, c) {
        // Get cells around hit cell
        const possibleCells = this.determineCells(cpuHitMoves, r, c);

        possibleCells.forEach(cell => {
            if (this.gameBoard.moves.includes(cell)) {
                cpuHitMoves.push(cell);
            }
        });
        return cpuHitMoves;
    }
    determineCells(cpuHitMoves, r, c) {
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
}


