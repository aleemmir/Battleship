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
    cpuAttackAfterHit(cpuNextMoves, cpuActiveHits) {
        const randomIndex = Math.floor(Math.random() * cpuNextMoves.length);
        const attack = cpuNextMoves[randomIndex].coordinates;
        cpuNextMoves.splice(randomIndex, 1);
        return this.launchCpuAttack(attack, cpuActiveHits);
    }
    launchCpuAttack(move, cpuActiveHits) {
        const arr = move.split(',').map(Number);
        const r = arr[0];
        const c = arr[1];
        // Remove from moves array
        const moves = this.gameBoard.moves;
        const movesIndex = moves.indexOf(move);
        if (movesIndex !== -1) moves.splice(movesIndex, 1);
        // Remove from cpuHunt array
        const cpuHunt = this.gameBoard.cpuHunt;
        const cpuHuntIndex = cpuHunt.indexOf(move);
        if (cpuHuntIndex !== -1) cpuHunt.splice(cpuHuntIndex, 1);

        this.opponent.gameBoard.receiveAttack(r, c);
        return [r, c];
    }

    // Methods used to get data for the algorithm
    addCells(cells, cpuNextMoves, targetShip) {
        cells.forEach(cell => {
            if (this.gameBoard.moves.includes(cell)) {
                const [r, c] = cell.split(',').map(Number);
                cpuNextMoves.push({
                    coordinates: cell,
                    ship: targetShip
                });
            }
        });
        return cpuNextMoves;
    }
    determineCellsAfterHit(cpuNextMoves, cpuActiveHits, r, c) {
        const targetShip = this.opponent.gameBoard.grid[r][c];
        // If no active hit cell, get cells around hit cell
        if (cpuNextMoves.length === 0) {
            const possibleCells = [`${r-1},${c}`, `${r+1},${c}`, `${r},${c-1}`, `${r},${c+1}`];
            return this.addCells(possibleCells, cpuNextMoves, targetShip);
        }

        if (this.horizontalHits(cpuActiveHits, r, c)) {
            // Filter out cells that have different rows only if there is one ship currently being attacked
            console.log(cpuNextMoves);

            const possibleCells = [`${r},${c-1}`, `${r},${c+1}`];
            cpuNextMoves = this.addCells(possibleCells, cpuNextMoves, targetShip);
            console.log(cpuNextMoves);

            cpuNextMoves = cpuNextMoves.filter(obj => obj.coordinates.split(',')[0] === String(r));
            return cpuNextMoves;
        } 
        
        if (this.verticalHits(cpuActiveHits, r, c)) {
            // Filter out cells that have different columns only if there is one ship currently being attacked
            console.log('vertical');
            const possibleCells = [`${r-1},${c}`, `${r+1},${c}`];
            cpuNextMoves = this.addCells(possibleCells, cpuNextMoves, targetShip);
            cpuNextMoves = cpuNextMoves.filter(obj => obj.coordinates.split(',')[1] === String(c));
            return cpuNextMoves;
        }
        return cpuNextMoves;
    }
    horizontalHits(cpuActiveHits, r, c) {
        const left = `${r},${c-1}`;
        const right = `${r},${c+1}`;
        if (cpuActiveHits.some(hit => hit.coordinates === left) || 
            cpuActiveHits.some(hit => hit.coordinates === right)) {
            return true;    
        }        
        return false;
    }
    verticalHits(cpuActiveHits, r, c) {
        const up = `${r-1},${c}`;
        const down = `${r+1},${c}`;
        if (cpuActiveHits.some(hit => hit.coordinates === up) || 
            cpuActiveHits.some(hit => hit.coordinates === down)) {
            return true;
        }
        return false;
    }
    changeDirection(cpuNextMoves, cpuActiveHits) {
        // If dead end it reached, try the other direction
        // This implies that ships are beside each other
        cpuActiveHits.forEach(hit => {
            const [r, c] = hit.coordinates.split(',').map(Number);
            // Get cells around hit cell
            const possibleCells = [`${r-1},${c}`, `${r+1},${c}`, `${r},${c-1}`, `${r},${c+1}`];
            return this.addCells(possibleCells, cpuNextMoves, this.opponent.gameBoard.grid[r][c]);
        })
        return cpuNextMoves;
    }
    removeSunkenData(cpuActiveHits, cpuNextMoves) {
        // Filter out active hits whose ship has already sunk
        cpuActiveHits = cpuActiveHits.filter(hit => {
            const [r, c] = hit.coordinates.split(',').map(Number);
            const ship = this.opponent.gameBoard.grid[r][c];
            return ship && !ship.isSunk();
        });
        // Clear cpuNextMoves so cpu will stop guessing around sunken ship
        cpuNextMoves = [];
        // Get possible cells of all remaining actice hits
        cpuActiveHits.forEach(hit => {
            const [r, c] = hit.coordinates.split(',').map(Number);
            const possibleCells = [`${r-1},${c}`, `${r+1},${c}`, `${r},${c-1}`, `${r},${c+1}`];
            return this.addCells(possibleCells, cpuNextMoves, this.opponent.gameBoard.grid[r][c]);
        });
        return { cpuActiveHits, cpuNextMoves }
    }
}


