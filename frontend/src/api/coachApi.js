// coachApi: hent trænere (til dropdowns)

const API_URL = "http://localhost:3000/coaches";

export async function getCoaches() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch coaches");
    }

    return response.json();
}