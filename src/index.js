import { setupGame } from "./ui/eventHandler.js";
import { displayUserBoard } from "./ui/renderBoard.js";

document.addEventListener("DOMContentLoaded", () => {
    displayUserBoard();
    setupGame();
});


