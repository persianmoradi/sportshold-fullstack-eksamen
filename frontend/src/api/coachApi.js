// coachApi: hent, opret, ret og slet trænere

const API_URL = "http://localhost:3000/coaches";

export async function getCoaches() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch coaches");
    }

    return response.json();
}

export async function getCoachById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Could not fetch coach");
    }

    return response.json();
}

export async function createCoach(coach) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coach)
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function updateCoach(id, coach) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coach)
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function deleteCoach(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }
}
