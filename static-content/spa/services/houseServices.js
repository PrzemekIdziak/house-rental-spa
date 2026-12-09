import { getToken } from "../utils/token.js";

const API_BASE_URL = "";

export async function fetchHouseDetails(id) {
    const res = await fetch(`${API_BASE_URL}/houses/${id}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok) throw new Error(`Failed to fetch house details (status: ${res.status})`);
    return res.json();
}

export async function fetchHouses(skip = 0, limit = 2) {
    const res = await fetch(`${API_BASE_URL}/houses?skip=${skip}&limit=${limit}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok) throw new Error(`Failed to fetch houses (status: ${res.status})`);
    return res.json();
}

export async function fetchAvailableDays(hid, month) {
    const res = await fetch(`${API_BASE_URL}/houses/${hid}/availability?month=${month}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok) throw new Error(`Failed to fetch availability (status: ${res.status})`);
    return res.json();
}

//for searching
export async function fetchHousesFiltered(searchTitle, searchLocation, skip = 0, limit = 5) {
    const params = new URLSearchParams();
    if (searchTitle) params.append('searchTitle', searchTitle);
    if (searchLocation) params.append('searchLocation', searchLocation);
    params.append('skip', String(skip));
    params.append('limit', String(limit));

    const res = await fetch(`${API_BASE_URL}/houses?${params}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok) throw new Error(`Search failed (status: ${res.status})`);
    return res.json();
}

export async function createHouseRequest(body){
    const res = await fetch(`${API_BASE_URL}/houses`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + getToken()
        },
        body: JSON.stringify(body)
    });
    if (res.status !== 201) {
        const msg = await res.text();
        throw new Error(msg || "Failed to create house");
    }
    return res.json();
}
