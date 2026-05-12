export function submitUserName() {
    const form = document.getElementById("username-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userName = document.getElementById("username");
        return userName.value;
    });
}

export function startGame() {
    const userName = submitUserName();
    const user = new Player(userName, "human");
    console.log(user);
}