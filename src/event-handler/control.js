import { submitUserName } from "./userInformation.js";
import { Player } from "../models/player.js";
import { displayBoardSetup } from "../display/displaySetup.js";
import { setupGame } from "./setup.js";

export function startGame() {
    const form = document.getElementById("username-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userName = document.getElementById("username");
        //displayBoardSetup();
        //setupGame(userName);
    });

    displayBoardSetup();
    setupGame('Steve');
}