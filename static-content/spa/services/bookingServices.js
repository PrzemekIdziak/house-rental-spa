import { getToken } from "../utils/token.js";
const API_BASE_URL = "";

export async function fetchBookings(hid, skip = 0, limit = 2, startDate = null , endDate = null) {
    const params = new URLSearchParams();
    params.append("hid", String(hid));
    params.append("skip", String(skip));
    params.append("limit", String(limit));

    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const res = await fetch(`${API_BASE_URL}/bookings?${params.toString()}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok) throw new Error("Failed to fetch bookings");
    return res.json();
}

export async function fetchBookingFullDetails(id) {
    const res = await fetch(`${API_BASE_URL}/bookings/${id}`, { headers: { "Authorization": "Bearer " + getToken() }});
    if (!res.ok) throw new Error("Failed to fetch booking");
    const booking = await res.json();

    const [houseRes, userRes] = await Promise.all([
        fetch(`${API_BASE_URL}/houses/${booking.houseId}`, { headers: { "Authorization": "Bearer " + getToken() }}),
        fetch(`${API_BASE_URL}/users/${booking.userId}`, { headers: { "Authorization": "Bearer " + getToken() }})
    ]);

    const house = await houseRes.json();
    const user = await userRes.json();

    return { booking, house, user };
}

export async function deleteBookingRequest(id) {
    const res = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (res.status !== 204) throw new Error("Failed to delete");
}

export async function updateBookingRequest(id, startDate, endDate) {
    const res = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer " + getToken(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ startDate, endDate })
    });
    return res;
}

export async function createBookingRequest(hid, startDate, endDate) {
    const res = await fetch(`${API_BASE_URL}/bookings`, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + getToken(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            hid: parseInt(hid),
            startDate: startDate,
            endDate: endDate
        })
    });

    if (res.status !== 201) {
        const msg = await res.text();
        throw new Error(msg || "Failed to create booking");
    }
    return res.json();
}