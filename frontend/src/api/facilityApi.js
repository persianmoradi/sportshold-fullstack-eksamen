// facilityApi: hent anlæg (til dropdowns)

const API_URL = "http://localhost:3000/facilities";

export async function getFacilities() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch facilities");
    }

    return response.json();
}