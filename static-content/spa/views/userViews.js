import { div, h1, ul, li, a, span, input, button, label, p  } from "../utils/dsl.js";

export function buildUserDetailsView(user) {
    return div({},
        h1({}, "User Details"),
        ul({ class: "list-group mt-3" },
            li({ class: "list-group-item" }, `Username: ${user.name}`),
            li({ class: "list-group-item" }, `Email: ${user.email}`)
        ),
        a({ href: `#users/${user.id}/bookings`, class: "btn btn-primary mt-4" }, "View My Bookings")
    );
}

export function buildUserBookingsView(bookings, id, skip, limit) {
    const bookingItems = bookings.length === 0
        ? [li({ class: "list-group-item" }, "No bookings found for this user.")]
        : bookings.map(booking =>
            li({ class: "list-group-item d-flex justify-content-between align-items-center" },
                span({}, `${booking.houseTitle} | ${booking.startDate} → ${booking.endDate}`),
                a({ href: `#bookings/${booking.id}`, class: "btn btn-sm btn-info" }, "Details")
            )
        );

    const prevBtn = skip > 0
        ? a({ href: `#users/${id}/bookings?skip=${skip - limit}&limit=${limit}`, class: "btn btn-outline-secondary me-2" }, "← Previous")
        : null

    const nextBtn = bookings.length === limit
        ? a({ href: `#users/${id}/bookings?skip=${skip + limit}&limit=${limit}`, class: "btn btn-outline-secondary" }, "Next →")
        : null

    return div({},
        h1({}, "My Bookings"),
        ul({ class: "list-group mt-3 mb-4" }, ...bookingItems),
        div({ class: "d-flex mt-3" }, ...[prevBtn, nextBtn].filter(Boolean))
    );
}

export function buildSignUpView() {
    const nameInput = input({ id: 'signup-name', type: 'text', class: 'form-control mb-3', placeholder: 'Your name' });
    const emailInput = input({ id: 'signup-email', type: 'email', class: 'form-control mb-3', placeholder: 'email@example.com' });
    const passwordInput = input({ id: 'signup-password', type: 'password', class: 'form-control mb-3', placeholder: 'At least 6 characters' });
    const errorMsg = p({ class: 'text-danger mt-2', style: 'display:none' }, '');
    const submitBtn = button({ type: 'submit', class: 'btn btn-primary mt-2 w-100' }, 'Create Account');

    const form = document.createElement('form');
    form.appendChild(label({ class: 'form-label' }, 'Name'));
    form.appendChild(nameInput);
    form.appendChild(label({ class: 'form-label' }, 'Email'));
    form.appendChild(emailInput);
    form.appendChild(label({ class: 'form-label' }, 'Password'));
    form.appendChild(passwordInput);
    form.appendChild(errorMsg);
    form.appendChild(submitBtn);

    const layout = div({ class: 'row justify-content-center mt-5' },
        div({ class: 'col-md-4' },
            h1({ class: 'mb-4' }, 'Sign Up'),
            form,
            p({ class: 'mt-3 text-center' },
                'Already have an account? ',
                a({ href: '#users/login' }, 'Log in')
            )
        )
    );

    return { layout, form, nameInput, emailInput, passwordInput, errorMsg };
}

export function buildLoginView() {
    const emailInput = input({ id: 'login-email', type: 'email', class: 'form-control mb-3', placeholder: 'email@example.com' });
    const passwordInput = input({ id: 'login-password', type: 'password', class: 'form-control mb-3', placeholder: 'Password' });
    const errorMsg = p({ class: 'text-danger mt-2', style: 'display:none' }, '');
    const submitBtn = button({ type: 'submit', class: 'btn btn-primary mt-2 w-100' }, 'Log In');

    const form = document.createElement('form');
    form.appendChild(label({ class: 'form-label' }, 'Email'));
    form.appendChild(emailInput);
    form.appendChild(label({ class: 'form-label' }, 'Password'));
    form.appendChild(passwordInput);
    form.appendChild(errorMsg);
    form.appendChild(submitBtn);

    const layout = div({ class: 'row justify-content-center mt-5' },
        div({ class: 'col-md-4' },
            h1({ class: 'mb-4' }, 'Log In'),
            form,
            p({ class: 'mt-3 text-center' },
                "Don't have an account? ",
                a({ href: '#users/signup' }, 'Sign up')
            )
        )
    );

    return { layout, form, emailInput, passwordInput, errorMsg };
}