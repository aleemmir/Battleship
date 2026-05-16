import { setupGame } from "./ui/eventHandler.js";
import { displayUserBoard } from "./ui/display.js";

document.addEventListener("DOMContentLoaded", () => {
    displayUserBoard();
    setupGame();
});


