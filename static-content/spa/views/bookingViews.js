import {div, h1, h4, ul, li, a, span, button, input, label, p} from "../utils/dsl.js";

export function buildBookingsView(bookings, house, skip, limit) {
    const items = bookings.length === 0
        ? [li({ class: "list-group-item" }, "No bookings found for this house.")]
        : bookings.map(b =>
            li({ class: "list-group-item d-flex justify-content-between" },
                span({}, `${b.startDate} → ${b.endDate}`),
                a({ href: `#bookings/${b.id}`, class: "btn btn-sm btn-info" }, "Details")
            )
        );

    const prevBtn = skip > 0 ? a({ href: `#houses/${house.id}/bookings?skip=${skip - limit}&limit=${limit}`, class: "btn btn-outline-secondary me-2" }, "← Previous") : null;
    const nextBtn = bookings.length === limit ? a({ href: `#houses/${house.id}/bookings?skip=${skip + limit}&limit=${limit}`, class: "btn btn-outline-secondary" }, "Next →") : null;

    const backBtn = a({ href: `#houses/${house.id}`, class: "btn btn-outline-secondary mt-3" }, "← Back to House Details");

    return div({},
        h1({}, `Bookings for ${house.title}`),
        ul({ class: "list-group mt-3" }, ...items),
        div({ class: "d-flex mt-3" }, ...[prevBtn, nextBtn].filter(Boolean)),
        backBtn
    );
}

export function buildBookingDetailsView(booking, house, user) {
    const deleteBtn = button({ class: "btn btn-danger mb-5" }, "Delete Booking");
    const newStartInput = input({ type: "date", class: "form-control mb-2", value: booking.startDate });
    const newEndInput = input({ type: "date", class: "form-control mb-3", value: booking.endDate });
    const updateBtn = button({ class: "btn btn-success" }, "Update Booking");
    const backBtn = a({ href: `#houses/${booking.houseId}/bookings`, class: "btn btn-outline-secondary mt-3 ms-2" }, "← Back to Bookings");

    const layout = div({},
        h1({}, `Booking at ${house.title}`),
        ul({ class: "list-group mt-3 mb-4" },
            li({ class: "list-group-item" }, "House: ", a({ href: `#houses/${booking.houseId}`}, house.title)),
            li({ class: "list-group-item" }, `Start Date: ${booking.startDate}`),
            li({ class: "list-group-item" }, `End Date: ${booking.endDate}`),
            li({ class: "list-group-item" }, "Booker: ", a({ href: `#users/${booking.userId}` }, user.name))
        ),

        deleteBtn,

        h4({}, "Change Dates"),
        newStartInput,
        newEndInput,
        div({ class: "d-flex" },
            updateBtn,
            backBtn
        )
    );

    return { layout, deleteBtn, updateBtn, newStartInput, newEndInput };
}

export function buildCreateBookingView(house) {
    const startInput = input({ type: "date", id: "startDate", class: "form-control mb-3", required: true });
    const endInput = input({ type: "date", id: "endDate", class: "form-control mb-3", required: true });
    const submitBtn = button({ type: "submit", class: "btn btn-primary mt-2" }, "Confirm Booking");

    const form = document.createElement("form");
    form.appendChild(label({ class: "form-label fw-bold" }, "Start Date"));
    form.appendChild(startInput);
    form.appendChild(label({ class: "form-label fw-bold" }, "End Date"));
    form.appendChild(endInput);
    form.appendChild(submitBtn);

    const layout = div({},
        h1({}, "Book House: " + house.title),
        p({ class: "text-muted mb-4" }, `Price per night: ${house.pricePerNight}€`),
        form,
        a({ href: `#houses/${house.id}`, class: "btn btn-outline-secondary mt-4" }, "← Cancel and go back")
    );

    return { layout, form, startInput, endInput };
}