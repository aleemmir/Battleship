import { submitUserName } from "./userInformation.js";
import { Player } from "../models/player.js";
import { displayBoardSetup } from "../display/displaySetup.js";
import { displayComputerBoard } from "../display/displayComputerBoard.js";
import { displayGame } from "../display/displayGameplay.js";
import { setupGame } from "./setup.js";
import { playGame, placeComputerShips } from "./gameplay.js";
import { saveComputersBoardSetup } from "../services/gameplayStorage.js";

export function startGame() {
    const form = document.getElementById("username-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userName = document.getElementById("username");
        //displayBoardSetup();
        //setupGame(userName);
    });
    const user = new Player('Steve', "human");
    const computer = new Player('CPU', 'computer');

    displayBoardSetup(user);
    setupGame(user);


    const startBtn = document.getElementById('start-btn');
    startBtn.addEventListener('click', () => {
        //displayGame();
        
    });

    displayComputerBoard();

    placeComputerShips(computer);

    displayGame(computer);

    playGame(user, computer);
}