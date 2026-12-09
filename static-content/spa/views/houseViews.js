import {div, h1, span, a, table, thead, tbody, tr, th, li, ul, button, input, label} from "../utils/dsl.js";

export function buildHouseDetailsView(house, location, owner) {
    // botão que alterna visibilidade do formulário
    const viewBookingsBtn = button({ class: "btn btn-warning mt-3" }, "View Bookings by Interval");

    // formulário escondido por defeito
    const intervalForm = document.createElement("form");
    intervalForm.style.display = "none";
    intervalForm.className = "mt-3";

    const startInput = input({ type: "date", class: "form-control mb-2", id: `start-${house.id}` });
    const endInput = input({ type: "date", class: "form-control mb-2", id: `end-${house.id}` });
    const submitBtn = button(
        { type: "submit", class: "btn btn-primary" },
        "Filter"
    );

    intervalForm.appendChild(label({ class: "form-label fw-bold" }, "Start Date"));
    intervalForm.appendChild(startInput);
    intervalForm.appendChild(label({ class: "form-label fw-bold" }, "End Date"));
    intervalForm.appendChild(endInput);
    intervalForm.appendChild(submitBtn);

    // garante que end date é sempre posterior à start date
    startInput.addEventListener('change', () => {
        endInput.setAttribute('min', startInput.value);
        if (endInput.value && endInput.value <= startInput.value) {
            endInput.value = '';
        }
    });

    // alterna visibilidade ao clicar
    viewBookingsBtn.addEventListener("click", (e) => {
        e.preventDefault();
        intervalForm.style.display = intervalForm.style.display === "none" ? "block" : "none";
    });

    // ao submeter, navega para a rota com query params apenas se existirem
    intervalForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const s = startInput.value ? `startDate=${encodeURIComponent(startInput.value)}` : "";
        const en = endInput.value ? `endDate=${encodeURIComponent(endInput.value)}` : "";
        const qs = [s, en].filter(Boolean).join("&");
        window.location.hash = `#houses/${house.id}/reserved${qs ? "?" + qs : ""}`;
    });

    return div({},
        h1({}, `${house.title} details`),
        ul({ class: "list-group mt-3 mb-4" },
            li({ class: "list-group-item" },
                "Location: ",
                a({ href: `#locations/${house.locationId}`}, `${location.name}`)
            ),
            li({ class: "list-group-item" }, `Area: ${house.areaSqMt}m²`),
            li({ class: "list-group-item" }, `Price per Night: ${house.pricePerNight}€`),
            li({ class: "list-group-item" }, `Description: ${house.description}`),
            li({ class: "list-group-item" },
                "Owner: ",
                a({ href: `#users/${house.ownerId}` }, `${owner.name}`)
            ),
            li({ class: "list-group-item" },
                "Bookings: ",
                a({ href: `#houses/${house.id}/bookings` }, `${house.title}'s bookings`)
            ),
            // botão e formulário aparecem abaixo da lista, e o formulário só é visível após o clique
            viewBookingsBtn,
            intervalForm,
            a({ href: `#houses/${house.id}/availability`, class: "btn btn-info mt-3" }, "View Available Days"),
            a({ href: `#houses/${house.id}/book`, class: "btn btn-success mt-3 me-2" }, "Book this House"),
            a({ href: `#houses`, class: "btn btn-outline-secondary mt-3 ms-2" }, "← Back to All Houses")
            )
    );
}

export function buildHousesView(houses, skip, limit) {
    const listItems = houses.map(house =>
        li({ class: "list-group-item" },
            a({
                    href: `#houses/${house.id}`},
                `${house.title}`)
        )
    );

    const prevBtn = skip > 0
        ? a({ href: `#houses?skip=${skip - limit}&limit=${limit}`, class: "btn btn-outline-secondary me-2" }, "← Previous")
        : null

    const nextBtn = houses.length === limit
        ? a({ href: `#houses?skip=${skip + limit}&limit=${limit}`, class: "btn btn-outline-secondary" }, "Next →")
        : null

    const pagination = div({ class: "d-flex mt-3" },
        ...[prevBtn, nextBtn].filter(Boolean)
    )

    const createBtn = a({ href: `#houses/create`, class: "btn btn-primary mt-3" }, "Create House")

    return div({},
        h1({}, "Houses"),
        ul({ class: "list-group mt-3" }, ...listItems),
        pagination,
        createBtn
    )
}


export function buildBookingsByIntervalView(house, bookings, skip, limit) {
    const bookingItems = bookings.length === 0
        ? [li({ class: "list-group-item" }, "No bookings found for this user.")]
        : bookings.map(booking =>
            li({ class: "list-group-item d-flex justify-content-between align-items-center" },
                span({}, `${house.title} | ${booking.startDate} → ${booking.endDate}`),
                a({ href: `#bookings/${booking.id}`, class: "btn btn-sm btn-info" }, "Details")
            )
        );

    const prevBtn = skip > 0
        ? a({ href: `#houses/${house.id}/reserved?skip=${skip - limit}&limit=${limit}`, class: "btn btn-outline-secondary me-2" }, "← Previous")
        : null

    const nextBtn = bookings.length === limit
        ? a({ href: `#houses/${house.id}/reserved?skip=${skip + limit}&limit=${limit}`, class: "btn btn-outline-secondary" }, "Next →")
        : null

    return div({},
        h1({}, `${house.title}'s Bookings`),
        ul({ class: "list-group mt-3 mb-4" }, ...bookingItems),
        div({ class: "d-flex mt-3" }, ...[prevBtn, nextBtn].filter(Boolean)),
        a({ href: `#houses/${house.id}`, class: "btn btn-outline-secondary mt-3" }, "← Back to House Details")
    );
}

export function buildAvailableDaysView(house, monthName, year, prevMonth, nextMonth, calendarRows, hid) {
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return div({},
        h1({}, `Available Days — ${house.title}`),
        div({ class: 'd-flex align-items-center mb-3' },
            a({ href: `#houses/${hid}/availability?month=${prevMonth}`, class: 'btn btn-outline-secondary me-3' }, '← Prev'),
            span({ class: 'fw-bold fs-5' }, `${monthName} ${year}`),
            a({ href: `#houses/${hid}/availability?month=${nextMonth}`, class: 'btn btn-outline-secondary ms-3' }, 'Next →')
        ),
        table({ class: 'table table-bordered text-center' },
            thead({}, tr({}, ...dayNames.map(d => th({ class: 'p-2' }, d)))),
            tbody({}, ...calendarRows)
        ),
        div({ class: 'mt-2' },
            span({ class: 'badge bg-success me-2' }, '■'), span({}, 'Available  '),
            span({ class: 'text-muted ms-3 me-1' }, '■'), span({}, 'Unavailable / Past')
        ),
        a({ href: `#houses/${hid}`, class: 'btn btn-outline-secondary mt-3' }, '← Back to House Details')
    );
}

export function buildCreateHouseView(){
        const nameInput = input({
            id: 'houseName',
            type: 'text',
            class: 'form-control mb-3',
            placeholder: 'House Name'
        })

        const locationInput = document.createElement('input');
        locationInput.type = 'text';
        locationInput.id = 'location-input';
        locationInput.className = 'form-control mb-3';
        locationInput.placeholder = 'House Location';
        locationInput.setAttribute('list', 'location-suggestions');

        const datalist = document.createElement('datalist');
        datalist.id = 'location-suggestions';

        const areaInput = input({
            id: 'houseArea',
            type: 'text',
            class: 'form-control mb-3',
            placeholder: 'House Area'
        })
        const priceInput = input({
            id: 'housePrice',
            type: 'text',
            class: 'form-control mb-3',
            placeholder: 'House Price'
        })
        const descriptionInput = input({
            id: 'houseDescription',
            type: 'text',
            class: 'form-control mb-3',
            placeholder: 'House Description'
        })

        const form = document.createElement('form')
        form.appendChild(label({ class: 'form-label' }, 'Name'));
        form.appendChild(nameInput);
        form.appendChild(label({ class: 'form-label' }, 'Location'));
        form.appendChild(locationInput);
        form.appendChild(datalist);
        form.appendChild(label({ class: 'form-label' }, 'Area SqMt'));
        form.appendChild(areaInput);
        form.appendChild(label({ class: 'form-label' }, 'Price per Night'));
        form.appendChild(priceInput);
        form.appendChild(label({ class: 'form-label' }, 'Description'));
        form.appendChild(descriptionInput);

        const createBtn = button({ type: 'submit', class: 'btn btn-primary mt-3' }, 'Create House');
        const cancelBtn = a({ href: `#houses`, class: 'btn btn-outline-secondary mt-3 ms-2' }, '← Cancel and go back');
        const buttonsContainer = div({ class: 'd-flex' }, createBtn, cancelBtn);

        form.appendChild(buttonsContainer);
        const layout = div({}, h1({}, 'Create House'), form);

        return { layout, form, nameInput, locationInput, areaInput, priceInput, descriptionInput };
}
