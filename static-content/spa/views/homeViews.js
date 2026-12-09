import { div, h1, h4, p, label, input, button, a, ul, li } from "../utils/dsl.js";

export function buildHomeView() {
    const titleInput = input({
        id: 'searchTitle',
        type: 'text',
        class: 'form-control mb-2',
        placeholder: 'Search by house title...'
    });

    const locationInput = input({
        id: 'searchLocation',
        type: 'text',
        class: 'form-control mb-2',
        placeholder: 'Search by location name...'
    });

    const form = document.createElement('form');
    form.appendChild(label({ class: 'form-label' }, 'Search'));
    form.appendChild(titleInput);
    form.appendChild(locationInput);
    form.appendChild(button({ type: 'submit', class: 'btn btn-primary' }, 'Search'));

    const resultsContainer = div({ id: 'searchResults', class: 'mt-4' });

    const layout = div({},
        h1({}, 'Welcome to Houses & Bookings'),
        div({ class: 'mb-4 mt-3' },
            a({ href: '#houses', class: 'btn btn-outline-secondary me-2' }, 'Get All Houses'),
            a({ href: '#locations/create', class: 'btn btn-outline-primary' }, 'Create New Location')
        ),
        h4({}, 'Search Houses'),
        form,
        resultsContainer
    );

    return { layout, form, titleInput, locationInput, resultsContainer };
}

export function buildSearchResultsView(houses, skip, limit) {
    const items = houses.length === 0
        ? [p({ class: 'text-muted' }, 'No houses found.')]
        : houses.map(house =>
            li({ class: 'list-group-item' },
                a({ href: `#houses/${house.id}` }, house.title)
            )
        );

    const prevBtn = skip > 0
        ? button({ class: 'btn btn-outline-secondary me-2' }, '← Previous')
        : null;
    const nextBtn = houses.length === limit
        ? button({ class: 'btn btn-outline-secondary' }, 'Next →')
        : null;

    const layout = div({},
        ul({ class: 'list-group' }, ...items),
        div({ class: 'd-flex mt-3' }, ...[prevBtn, nextBtn].filter(Boolean))
    );

    return { layout, prevBtn, nextBtn };
}