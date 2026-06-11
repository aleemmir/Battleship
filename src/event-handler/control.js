import { Player } from "../models/player.js";
import { saveUsername, restoreUsername } from "../services/usernameStorage.js";
import { displayUsername } from "../display/displayUsername.js";
import { displayBoardSetup } from "../display/displayPlacedShips.js";
import { displayGame } from "../display/displayGameplay.js";
import { setupGame } from "./placeShips.js";
import { playGame } from "./gameplay.js";
import { restoreAndDisplayWinner, winnerDialog } from "./winnerDialog.js";

export function runGame() {
    // Create game instance
    let game = gameEvents();

    // Initialize setup
    const form = document.getElementById("username-form");
    form.style.display = 'flex';
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById('username-input').value;
        saveUsername(username);
        game = gameEvents();
        game.initializeSetup();
    });

    if (localStorage.getItem('username') !== null) {
        game.initializeSetup();
    } else {
        document.getElementById('username-form').style.display = 'flex';
    }
        

    // Start Game
    const startBtn = document.getElementById('start-btn');
    startBtn.addEventListener('click', () => {
        game.startGame();
    });

     // Check for winner
    if (localStorage.getItem('winner') !== null) 
        game.winner();

    if (localStorage.getItem('computerBoard') !== null) {
        game.startGame();
    }
}

function gameEvents() {
    const user = new Player(restoreUsername(), 'human');
    const computer = new Player('computer', 'computer');

    user.setOppenent(computer);
    computer.setOppenent(user);

    const initializeSetup = () => {
        displayBoardSetup(user);
        setupGame(user);
    }

    const startGame = () => {
        displayUsername(restoreUsername());
        displayGame();
        playGame(user, computer);
    }

    const winner = () => {
        restoreAndDisplayWinner();
        winnerDialog();
    }

    return { initializeSetup, startGame, winner }
}