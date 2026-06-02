export function saveWinner(name) {
    localStorage.setItem('winner', JSON.stringify(name));
}
export function restoreWinner() {
    return JSON.parse(localStorage.getItem('winner'));
}