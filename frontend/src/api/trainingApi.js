// trainingApi: CRUD for træninger

const API_URL = "http://localhost:3000/trainings";

export async function getTrainings() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch trainings");
    }

    return response.json();
}

export async function createTraining(training) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(training)
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function deleteTraining(id) {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (!response.ok) {
        throw new Error("Could not delete training");
    }
}