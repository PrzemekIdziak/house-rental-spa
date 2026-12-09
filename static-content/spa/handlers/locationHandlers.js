import {createLocationRequest, fetchLocationDetails, fetchLocationsByType} from "../services/locationServices.js";
import {
    buildCreateLocationView,
    buildExistingLocationsTable,
    buildLocationDetailsView,
    buildParentSelector
} from "../views/locationViews.js";
import { buildErrorView } from "../views/errorViews.js";

export function getLocationDetails(mainContent, params){
    const id = params.id

    fetchLocationDetails(id)
        .then(data => {
            const view = buildLocationDetailsView(data.location, data.parent);
            mainContent.replaceChildren(view);
        })
        .catch(err => {
            mainContent.appendChild(buildErrorView(err));
        });
}

export function getCreateLocationView(mainContent) {
    const parentTypeMap = {
        'REGION': 'COUNTRY',
        'CITY': 'REGION',
        'MUNICIPALITY': 'CITY',
        'LOCALITY': 'MUNICIPALITY'
    };

    const { layout, form, nameInput, typeSelect, parentContainer, existingContainer } = buildCreateLocationView();

    typeSelect.addEventListener('change', () => {
        const selectedType = typeSelect.value;
        parentContainer.replaceChildren();
        existingContainer.replaceChildren();

        if (!selectedType) return;
        if (selectedType === 'COUNTRY') {
            fetchLocationsByType('COUNTRY')
                .then(countries => {
                    if (typeSelect.value !== selectedType) return;
                    existingContainer.replaceChildren(buildExistingLocationsTable(selectedType, null, countries));
                })
                .catch(err => existingContainer.appendChild(buildErrorView(err)));
            return;
        }

        const parentType = parentTypeMap[selectedType];

        Promise.all([
            fetchLocationsByType(parentType),
            fetchLocationsByType(selectedType)
        ]).then(([parentLocations, existingLocations]) => {
            if (typeSelect.value !== selectedType) return;

            parentContainer.replaceChildren(buildParentSelector(parentType, parentLocations));
            existingContainer.replaceChildren(buildExistingLocationsTable(selectedType, parentType, existingLocations, parentLocations));
        }).catch(err => existingContainer.appendChild(buildErrorView(err)));
    });

    form.addEventListener('submit', e => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const type = typeSelect.value;

        if (!name) { alert('Name is required'); return; }
        if (!type) { alert('Type is required'); return; }

        const parentSelect = document.getElementById('parentId');
        const parentId = parentSelect ? parseInt(parentSelect.value) || null : null;

        if (type !== 'COUNTRY' && !parentId) {
            alert('Please select a parent location');
            return;
        }

        const body = parentId ? { name, type, parentId } : { name, type };

        createLocationRequest(body)
            .then(data => {
                window.location.hash = `locations/${data.locationId}`;
            })
            .catch(err => mainContent.appendChild(buildErrorView(err)));
    });

    mainContent.replaceChildren(layout);
}