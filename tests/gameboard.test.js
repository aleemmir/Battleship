import { Gameboard } from "../src/models/gameboard";

let gameboard;
beforeEach(() => {
    gameboard = new Gameboard();
});

describe("Gameboard's placeShips method", () => {
    let length = 4;
    test("placeShips updates correct cells", () => {
        gameboard.placeShips(length, 4, 5, 0, -1);
        expect(gameboard.grid[4][5]).not.toEqual(null);
        expect(gameboard.grid[4][4]).not.toEqual(null);
        expect(gameboard.grid[4][3]).not.toEqual(null);
        expect(gameboard.grid[4][2]).not.toEqual(null);
    });
    test("Out of bounds ship returns null", () => {
        gameboard.placeShips(length, 7, 0, 1, 0)
        expect(gameboard.grid[7][0]).toEqual(null);
        expect(gameboard.grid[8][0]).toEqual(null);
        expect(gameboard.grid[9][0]).toEqual(null);
    });
    test("ship cannot be placed on occupied cells", () => {
        gameboard.placeShips(length, 2, 3, 1, 0);
        gameboard.placeShips(length, 2, 3, 0, 1);
        expect(gameboard.grid[2][3]).not.toEqual(null);
        expect(gameboard.grid[2][4]).toEqual(null);
        expect(gameboard.grid[2][5]).toEqual(null);
        expect(gameboard.grid[2][6]).toEqual(null);
    });
});

describe("Gameboard's undoPlacement() method", () => {
    test("removing ship makes cells [4][4] and [4][5] null", () => {
        gameboard.placeShips(2, 4, 4, 0, 1);
        gameboard.undoLastPlacement();
        expect(gameboard.grid[4][4]).toEqual(null);
        expect(gameboard.grid[4][5]).toEqual(null);
    });
});