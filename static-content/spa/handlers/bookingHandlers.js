import { fetchBookings, fetchBookingFullDetails, deleteBookingRequest, updateBookingRequest, createBookingRequest } from "../services/bookingServices.js";
import { buildBookingsView, buildBookingDetailsView, buildCreateBookingView} from "../views/bookingViews.js";
import { fetchHouseDetails } from "../services/houseServices.js";
import { buildErrorView } from "../views/errorViews.js";

export function getBookings(mainContent, params) {
    const hid = params.hid;
    const skip = params?.skip ? parseInt(params.skip) : 0;
    const limit = params?.limit ? parseInt(params.limit) : 2;

    Promise.all([
        fetchHouseDetails(hid),
        fetchBookings(hid, skip, limit)
    ])
        .then(([house, bookings]) => {
            mainContent.replaceChildren(buildBookingsView(bookings, house, skip, limit));
        })
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}

export function getBookingDetails(mainContent, params) {
    fetchBookingFullDetails(params.id)
        .then(({ booking, house, user }) => {
            const {
                layout,
                deleteBtn,
                updateBtn,
                newStartInput,
                newEndInput
            } = buildBookingDetailsView(booking, house, user);

            deleteBtn.addEventListener("click", () => {
                if (confirm("Are you sure you want to delete this booking?")) {
                    deleteBookingRequest(booking.id)
                        .then(() => {
                            alert("Booking deleted");
                            window.location.hash = "#home";
                        })
                        .catch(err => mainContent.appendChild(buildErrorView(err)));
                }
            });

            updateBtn.addEventListener("click", () => {
                const start = newStartInput.value;
                const end = newEndInput.value;

                if (start === booking.startDate && end === booking.endDate) {
                    alert("No changes detected in dates.");
                    return;
                }

                updateBookingRequest(booking.id, start, end)
                    .then(res => {
                        if (res.ok) {
                            alert("Booking updated successfully!");
                            getBookingDetails(mainContent, params);
                        } else if (res.status === 400 || res.status === 409) {
                            alert("Those dates are invalid or overlap with another booking!");
                        } else throw new Error("Failed to update");
                    })
                    .catch(err => mainContent.appendChild(buildErrorView(err)));
            });

            mainContent.replaceChildren(layout);
        })
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}

export function getCreateBookingView(mainContent, params) {
    const hid = params.hid;

    fetchHouseDetails(hid)
        .then(house => {
            const { layout, form, startInput, endInput } = buildCreateBookingView(house);

            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const start = startInput.value;
                const end = endInput.value;

                if (new Date(start) >= new Date(end)) {
                    alert("Start date must be before end date.");
                    return;
                }

                createBookingRequest(hid, start, end)
                    .then(data => {
                        alert("Booking successful!");
                        window.location.hash = `#bookings/${data.id}`;
                    })
                    .catch(err => mainContent.appendChild(buildErrorView(err)));
            });

            mainContent.replaceChildren(layout);
        })
        .catch(err => mainContent.appendChild(buildErrorView(err)));
}