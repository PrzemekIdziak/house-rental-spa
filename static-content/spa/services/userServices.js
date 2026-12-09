import { getToken } from "../utils/token.js";
const API_BASE_URL = "";

export async function fetchUserDetails(id) {
    const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok)
        throw new Error(`Failed to fetch user (status: ${res.status})`);
    return res.json();
}

export async function fetchUserBookings(id, skip = 0, limit = 2) {
    const res = await fetch(`${API_BASE_URL}/users/${id}/bookings?skip=${skip}&limit=${limit}`, {
        headers: { "Authorization": "Bearer " + getToken() }
    });
    if (!res.ok)
        throw new Error(`Failed to fetch user bookings`);
    return res.json();
}

export async function createUser(name, email, password) {
    const res = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    });
    if (res.status !== 201)
        throw new Error(`Failed to create user (status: ${res.status})`);
    return res.json();
}

export async function loginUser(email, password) {
    const res = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    if (!res.ok)
        throw new Error("Wrong credentials");
    return res.json();
}