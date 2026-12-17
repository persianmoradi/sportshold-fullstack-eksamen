// coachApi: hent trænere (til dropdowns)

import { coaches } from "../mocks/coaches.js";

// const API_URL = "http://localhost:3000/coaches";

// ========== MOCK DATA ==========

export async function getCoaches() {
    return [...coaches];
}

// ========== REST API ==========

/*
export async function getCoaches() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch coaches");
    }

    return response.json();
}
*/
