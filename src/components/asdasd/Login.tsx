import { useState } from "react";

interface LoginProps { onSuccess: () => void }

export default function Login({ onSuccess }: LoginProps) {
    const [user, setUser] = useState("");
    const [pass, setPass] = useState("");

    async function submit() {
        const res = await fetch("http://localhost:3001/api/signin", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: user, password: pass })
        });
        if (!res.ok) return alert("Login failed");
        const data = await res.json();
        localStorage.setItem("token", data.token);
        onSuccess();
    }

    return (
        <div>
            <h2>Login</h2>
            <input value={user} onChange={e => setUser(e.target.value)} placeholder="Username" />
            <input value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" type="password" />
            <button onClick={submit}>Login</button>
        </div>
    );
}
