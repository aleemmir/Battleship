export class Ship {
    constructor(length) {
        this.length = length;
        this.hitCount = 0;
        this.id = crypto.randomUUID();
    }
    hit() { this.hitCount++; }
    isSunk() { return this.hitCount >= this.length; }
}