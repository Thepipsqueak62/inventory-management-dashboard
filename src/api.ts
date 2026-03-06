const API_URL = "http://localhost:3001";

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No auth token. Please login.");

    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers
        }
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(`API error ${res.status}: ${msg}`);
    }

    return res.json();
}
