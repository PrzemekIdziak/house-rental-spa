const TOKEN_KEY = 'auth_token';
const USER_ID_KEY = 'auth_user_id';

export function getToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

export function setSession(token, userId) {
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(USER_ID_KEY, String(userId));
}

export function clearSession() {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_ID_KEY);
}

export function getLoggedUserId() {
    return sessionStorage.getItem(USER_ID_KEY);
}

export function isLoggedIn() {
    return getToken() !== null;
}