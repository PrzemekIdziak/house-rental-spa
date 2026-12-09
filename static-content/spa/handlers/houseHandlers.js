import {fetchAvailableDays, fetchHouseDetails, fetchHouses, createHouseRequest} from "../services/houseServices.js";
import {buildAvailableDaysView, buildHouseDetailsView, buildHousesView, buildCreateHouseView, buildBookingsByIntervalView} from "../views/houseViews.js";
import { buildErrorView } from "../views/errorViews.js";
import {fetchLocationDetails, fetchLocationsByName, fetchLocationsByType} from "../services/locationServices.js";
import { fetchUserDetails } from "../services/userServices.js";
import {td, tr} from "../utils/dsl.js";
import {fetchBookings} from "../services/bookingServices.js";

export function getHouseDetails(mainContent, params) {
    const id = params.id;

    fetchHouseDetails(id)
        .then(house => {
            return Promise.all([
                Promise.resolve(house),
                fetchLocationDetails(house.locationId),
                fetchUserDetails(house.ownerId)
            ]);
        })
        .then(([house, locationData, owner]) => {
            const location = locationData.location;
            const view = buildHouseDetailsView(house, location, owner);
            mainContent.replaceChildren(view);
        })
        .catch(err => {
            mainContent.appendChild(buildErrorView(err));
        });
}

export function getHouses(mainContent, params) {
    const skip = params?.skip ? parseInt(params.skip) : 0;
    const limit = params?.limit ? parseInt(params.limit) : 2;

    fetchHouses(skip, limit)
        .then(data => {
            const view = buildHousesView(data.houses, skip, limit);
            mainContent.replaceChildren(view);
        })
        .catch(err => {
            mainContent.replaceChildren(buildErrorView(err));
        });
}

export function getBookingsByInterval(mainContent, params) {
    const id = params.id;
    const startDate = params.startDate;
    const endDate = params.endDate;
    const skip = 0;
    const limit = 1000;

    Promise.all([
        fetchHouseDetails(id),
        fetchBookings(id, skip, limit, startDate, endDate)
    ])
        .then(([house, bookings]) => {
            const view = buildBookingsByIntervalView(house, bookings, skip, limit);
            mainContent.replaceChildren(view);
        })
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}

export function getAvailableDays(mainContent, params) {
    const hid = params.id;
    const today = new Date();
    const defaultMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    const monthStr = params.month || defaultMonth;
    const [year, month] = monthStr.split('-').map(Number);

    Promise.all([
        fetchHouseDetails(hid),
        fetchAvailableDays(hid, monthStr)
    ])
        .then(([house, availabilityData]) => {
            const availableDays = new Set(availabilityData.availableDays);
            const firstDay = new Date(year, month - 1, 1);
            const daysInMonth = new Date(year, month, 0).getDate();
            const startDow = (firstDay.getDay() + 6) % 7;

            const calendarRows = [];
            let currentRow = [];
            for (let i = 0; i < startDow; i++) currentRow.push(td({ class: 'p-2' }, ''));

            for (let day = 1; day <= daysInMonth; day++) {
                const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const isAvailable = availableDays.has(dateStr);
                currentRow.push(td({ class: `p-2 ${isAvailable ? 'bg-success text-white' : 'text-muted'}` }, String(day)));
                if (currentRow.length === 7) { calendarRows.push(tr({}, ...currentRow)); currentRow = []; }
            }
            if (currentRow.length > 0) calendarRows.push(tr({}, ...currentRow));

            const prevDate = new Date(year, month - 2, 1);
            const nextDate = new Date(year, month, 1);
            const prevMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;
            const nextMonth = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}`;
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

            const view = buildAvailableDaysView(house, monthNames[month - 1], year, prevMonth, nextMonth, calendarRows, hid);
            mainContent.replaceChildren(view);
        })
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}


export function getCreateHouseView(mainContent) {
    const { layout, form, nameInput, locationInput, areaInput, priceInput, descriptionInput } = buildCreateHouseView();

    const datalist = layout.querySelector('#location-suggestions');

    locationInput.addEventListener('input', () => {
        const query = locationInput.value.trim();

        if (query.length < 3) {
            datalist.innerHTML = '';
            return;
        }

        fetchLocationsByName(query)
            .then(locations => {
                datalist.innerHTML = '';

                locations
                    .filter(loc => loc.type === 'LOCALITY')
                    .forEach(loc => {
                        const option = document.createElement('option');
                        option.value = loc.name;
                        option.dataset.id = loc.id;
                        datalist.appendChild(option);
                    });
            })
            .catch(err => console.error("Error fetching suggestions:", err));
    });

    form.addEventListener('submit', e => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const location = locationInput.value.trim();
        const area = parseFloat(areaInput.value);
        const price = parseFloat(priceInput.value);
        const description = descriptionInput.value.trim();

        if (!name || !location || !area || !price || !description) {
            alert('All fields are required');
            return;
        }

        fetchLocationsByName(location)
            .then(allLocations => {
                const found = allLocations.find(loc => loc.name.toLowerCase() === location.toLowerCase());

                if (!found) throw new Error('Please select a valid location from the suggestions.');
                return found.id;
            })
            .then(locationId => createHouseRequest({ title: name, locationId, areaSqMt: area, pricePerNight: price, description }))
            .then(data => { window.location.hash = `houses/${data.id}`; })
            .catch(err => {
                const existingError = mainContent.querySelector('.error-view');
                if (existingError) existingError.remove();
                mainContent.appendChild(buildErrorView(err));
            });
    });

    mainContent.replaceChildren(layout);
}