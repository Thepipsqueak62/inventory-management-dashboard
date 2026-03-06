import { useState } from "react";


interface SignupProps {
    onSuccess: () => void;
}

export default function Signup({ onSuccess }: SignupProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function submit() {
        setError(null);
        setLoading(true);

        try {
            await fetch("http://localhost:3001/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            // Automatically login after signup
            const res = await fetch("http://localhost:3001/api/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            if (!res.ok) throw new Error("Signup succeeded but login failed");

            const data = await res.json();
            localStorage.setItem("token", data.token);
            onSuccess();
        } catch (err: any) {
            setError(err.message || "Unknown error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ marginBottom: 16 }}>
            <h3>Create Account</h3>
            <input
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <button onClick={submit} disabled={loading}>
                {loading ? "Signing up..." : "Sign Up"}
            </button>
            {error && <div style={{ color: "red" }}>{error}</div>}
        </div>
    );
}
