// sportApi: hent sportsgrene (til dropdowns)


import { sports } from "../mocks/sports.js";

// const API_URL = "http://localhost:3000/sports";

// ========== MOCK DATA ==========

export async function getSports() {
    return [...sports];
}

// ========== REST API ==========

/*
export async function getSports() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch sports");
    }

    return response.json();
}
*/
