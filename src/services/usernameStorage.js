export function saveUsername(username) {
    localStorage.setItem('username', JSON.stringify(username));
}

export function restoreUsername(user) {
    return JSON.parse(localStorage.getItem('username'));
}



