import { Player } from "../src/models/player";

describe("Player class", () => {

    let user, player2;
    beforeEach(() => {
        user = new Player("Bob", 'human');
        computer = new Player("Ultron", 'Computer');
        user.setOppenent(computer);
        computer.setOppenent(user);
    });

    test("Release ship updates cell [4][4] to not null for user", () => {
        user.releaseShip(1, 4, 4, 0, 0);
        expect(user.gameBoard.grid[4][4]).not.toEqual(null);
    });
    test("User attack on cell[2][1] updates cpu's ship hitcount by 1", () => {
        computer.releaseShip(2, 2, 1, 0, 1);
        user.attackShip(2, 1);
        expect(computer.gameBoard.grid[2][1].hitCount).toEqual(1);
    });

    describe("youWin() method", () => {
        it("Should return true when all of computers ships are sunk", () => {
            computer.releaseShip(1, 2, 1, 0, 0);
            user.attackShip(2, 1);
            expect(user.youWin()).toEqual(true);
        });
        it("Should return false not all computer ships are sunk", () => {
            computer.releaseShip(1, 2, 1, 0, 0);
            expect(user.youWin()).toEqual(false);
        });
    });
});