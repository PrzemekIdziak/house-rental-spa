import { fetchUserDetails, fetchUserBookings, createUser, loginUser } from "../services/userServices.js";
import { buildUserDetailsView, buildUserBookingsView, buildSignUpView, buildLoginView } from "../views/userViews.js";
import { buildErrorView } from "../views/errorViews.js";
import { fetchHouseDetails } from "../services/houseServices.js";
import { setSession, clearSession, isLoggedIn, getLoggedUserId } from "../utils/token.js";
import { updateNavbar } from "../utils/navBar.js";

export function getUserDetails(mainContent, params) {
    fetchUserDetails(params.id)
        .then(user => mainContent.replaceChildren(buildUserDetailsView(user)))
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}

export function getUserBookings(mainContent, params) {
    const id = params.id;
    const skip = params?.skip ? parseInt(params.skip) : 0;
    const limit = params?.limit ? parseInt(params.limit) : 2;

    fetchUserBookings(id, skip, limit)
        .then(bookings => {
            const bookingsWithHousePromises = bookings.map(booking =>
                fetchHouseDetails(booking.houseId)
                    .then(house => {
                        return { ...booking, houseTitle: house.title };
                    })
            );
            return Promise.all(bookingsWithHousePromises);
        })
        .then(enrichedBookings => {
            mainContent.replaceChildren(buildUserBookingsView(enrichedBookings, id, skip, limit));
        })
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}

export function getSignUpView(mainContent) {
    const { layout, form, nameInput, emailInput, passwordInput, errorMsg } = buildSignUpView();

    form.addEventListener('submit', e => {
        e.preventDefault();
        errorMsg.style.display = 'none';

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        createUser(name, email, password)
            .then(data => {
                setSession(data.token, data.id);
                updateNavbar();
                window.location.hash = `#users/${data.id}`;
            })
            .catch(err => {
                errorMsg.textContent = err.message;
                errorMsg.style.display = 'block';
            });
    });

    mainContent.replaceChildren(layout);
}

export function getLoginView(mainContent) {
    const { layout, form, emailInput, passwordInput, errorMsg } = buildLoginView();

    form.addEventListener('submit', e => {
        e.preventDefault();
        errorMsg.style.display = 'none';

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        loginUser(email, password)
            .then(data => {
                setSession(data.token, data.id);
                updateNavbar();
                window.location.hash = `#users/${data.id}`;
            })
            .catch(err => {
                errorMsg.textContent = err.message;
                errorMsg.style.display = 'block';
            });
    });

    mainContent.replaceChildren(layout);
}

export function logout() {
    clearSession();
    updateNavbar();
    window.location.hash = '#home';
}