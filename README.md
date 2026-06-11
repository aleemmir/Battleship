# Battleship

A browser based Battleship game built from scratch using vanilla JavaScript, HTML and CSS.

![Battleship gameplay](./docs/images/battleship-demo.gif)
*Battleship gameplay*

## Features
- Turn-based gameplay against a computer opponent.
- Hit/miss tracking with visual board feedback.
- Interactive ship placement and can place ships both vertically and horizontally.
- Randomized computer ship placement and attack targeting.
- Test suite covering ship placement, boundary  validation, cell-collision handling, and hit/win-condition logic.


## Tech Stack
- **Core:** JavaScript
- **Markup** HTML CSS
- **Testing Framework** Jest

## How It Works
- Game state such as ship positions, hits/misses is managed with custom JavaScripts variables, event listeners and localStorage.
- The computer place ships randomly and select attack cells randomly enabling player vs computer gameplay.
- Users have control over where they place their ships and direction.

## Getting Started
```bash
git clone https://github.com/aleemmir/Battleship.git
cd battleship
open index.html   # or use like Live Server
```

### Running Tests
```bash
npm install
npm test
```
