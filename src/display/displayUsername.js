export function displayUsername(username) {
    const usernameDiv = document.getElementById('username');
    usernameDiv.removeAttribute('style');
    usernameDiv.textContent = `${username}'s Board`;
}