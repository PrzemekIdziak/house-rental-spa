import { isLoggedIn, getLoggedUserId, clearSession } from "./token.js";

export function updateNavbar() {
    const navRight = document.getElementById('navRight');
    if (!navRight) return;

    navRight.replaceChildren();

    if (isLoggedIn()) {
        const userId = getLoggedUserId();

        const profileBtn = document.createElement('a');
        profileBtn.href = `#users/${userId}`;
        profileBtn.className = 'btn btn-outline-secondary me-2';
        profileBtn.textContent = 'My Profile';

        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn btn-outline-danger';
        logoutBtn.textContent = 'Logout';
        logoutBtn.addEventListener('click', () => {
            clearSession();
            updateNavbar();
            window.location.hash = '#home';
        });

        navRight.appendChild(profileBtn);
        navRight.appendChild(logoutBtn);
    } else {
        const loginBtn = document.createElement('a');
        loginBtn.href = '#users/login';
        loginBtn.className = 'btn btn-outline-secondary me-2';
        loginBtn.textContent = 'Log In';

        const signupBtn = document.createElement('a');
        signupBtn.href = '#users/signup';
        signupBtn.className = 'btn btn-primary';
        signupBtn.textContent = 'Sign Up';

        navRight.appendChild(loginBtn);
        navRight.appendChild(signupBtn);
    }
}