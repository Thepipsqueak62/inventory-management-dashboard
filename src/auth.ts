export async function login(username: string, password: string) {
    const res = await fetch("http://localhost:3001/api/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });


    if (!res.ok) throw new Error("Invalid credentials");


    const data = await res.json();
    localStorage.setItem("token", data.token);
}