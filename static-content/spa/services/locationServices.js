import { getToken } from "../utils/token.js";

const API_BASE_URL = "";

export async function fetchLocationDetails(id){
    const res = await fetch(API_BASE_URL + "/locations/" + id)
        if (!res.ok) throw new Error(`Failed to fetch location details (status: ${res.status})`)

        const location = await res.json();
        let parent = null;
        if (location.parentId) {
            const parentRes = await fetch(`${API_BASE_URL}/locations/${location.parentId}`);
            if (parentRes.ok) {
                parent = await parentRes.json();
            }
        }

    return { location, parent };
}

export async function fetchLocationsByType(type) {
    const res = await fetch(`${API_BASE_URL}/locations?type=${type}`);
    if (!res.ok) throw new Error(`Failed to fetch ${type}s`);
    return res.json();
}

export async function fetchLocationsByName(name) {
    const res = await fetch(`${API_BASE_URL}/locations?name=${name}`);
    if (!res.ok) throw new Error(`Failed to fetch location with name ${name}`);
    return res.json();
}

export async function createLocationRequest(body) {
    const res = await fetch(`${API_BASE_URL}/locations`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + getToken()
        },
        body: JSON.stringify(body)
    });

    if (res.status !== 201) {
        const msg = await res.text();
        throw new Error(msg);
    }
    return res.json();
}