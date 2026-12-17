// sportApi: hent sportsgrene (til dropdowns)

const API_URL = "http://localhost:3000/sports";

export async function getSports() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch sports");
    }

    return response.json();
}
