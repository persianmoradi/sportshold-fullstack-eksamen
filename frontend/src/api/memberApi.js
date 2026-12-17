const API_URL = "http://localhost:3000/members";

export async function getMembers() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not fetch members");
    }

    return response.json();
}

export async function createMember(member) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(member)
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}