import { div, h1, ul, li, a, label, input, select, option, button, p, h4, table, thead, tbody, tr, th, td } from "../utils/dsl.js";

export function buildLocationDetailsView(location, parent) {
    return div({},
        h1({}, "Location Details"),
        ul({ class: "list-group mt-3" },
            createListItem("Name", location.name),
            createListItem("Type", location.type),
            createListItem("Parent", parent ? parent.name : "None")
        ),
        a({ href: "#locations/create", class: "btn btn-primary mt-3" }, "Create New Location")
    )
}

function createListItem(label, value) {
    return li({ class: "list-group-item" }, `${label}: ${value}`);
}

export function buildCreateLocationView() {
    const nameInput = input({ id: 'locationName', type: 'text', class: 'form-control mb-3', placeholder: 'Location name' });
    const typeSelect = select({ id: 'locationType', class: 'form-select mb-3' },
        option({ value: '' }, '-- Select type --'),
        ...['COUNTRY', 'REGION', 'CITY', 'MUNICIPALITY', 'LOCALITY'].map(t => option({ value: t }, t))
    );

    const parentContainer = div({ id: 'parentContainer', class: 'mb-3' });
    const existingContainer = div({ id: 'existingContainer', class: 'mt-4' });

    const form = document.createElement('form');
    form.appendChild(label({ class: 'form-label' }, 'Name'));
    form.appendChild(nameInput);
    form.appendChild(label({ class: 'form-label' }, 'Type'));
    form.appendChild(typeSelect);
    form.appendChild(parentContainer);
    form.appendChild(button({ type: 'submit', class: 'btn btn-primary mt-3' }, 'Create Location'));
    form.appendChild(existingContainer);

    const layout = div({}, h1({}, 'Create Location'), form);

    return { layout, form, nameInput, typeSelect, parentContainer, existingContainer };
}

//dynamically build the parent dropdown
export function buildParentSelector(parentType, parentLocations) {
    if (parentLocations.length === 0) {
        return p({ class: 'text-warning' }, `No ${parentType} available. Create one first.`);
    }
    return div({},
        label({ class: 'form-label' }, `Parent ${parentType}`),
        select({ id: 'parentId', class: 'form-select' },
            option({ value: '' }, `-- Select ${parentType} --`),
            ...parentLocations.map(loc => option({ value: String(loc.id) }, loc.name))
        )
    );
}

//dynamically build the existing locations table
export function buildExistingLocationsTable(selectedType, parentType, existingLocations, parentLocations = []) {
    const layout = div({}, h4({}, `Existing ${selectedType}s`));

    if (existingLocations.length === 0) {
        layout.appendChild(p({ class: 'text-muted' }, `No ${selectedType} locations created yet.`));
        return layout;
    }

    const parentMap = Object.fromEntries(parentLocations.map(l => [String(l.id), l.name]));

    const tHeadContent = tr({},
        th({}, 'Name'),
        selectedType !== 'COUNTRY' ? th({}, parentType) : null
    );

    const tBodyContent = existingLocations.map(loc =>
        tr({},
            td({}, loc.name),
            selectedType !== 'COUNTRY' ? td({}, parentMap[String(loc.parentId)] || '-') : null
        )
    );

    layout.appendChild(
        table({ class: 'table table-bordered table-sm' },
            thead({}, tHeadContent),
            tbody({}, ...tBodyContent)
        )
    );

    return layout;
}