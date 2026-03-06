import { useState } from "react";
import {api} from "../../api.ts";


interface AddItemFormProps {
    onAdded: () => void;
}

export default function AddItemForm({ onAdded }: AddItemFormProps) {
    const [sku, setSku] = useState("");
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState(0);
    const [location, setLocation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function submit() {
        setError(null);
        setLoading(true);

        try {
            await api("/api/inventory", {
                method: "POST",
                body: JSON.stringify({ sku, name, quantity, location })
            });

            setSku("");
            setName("");
            setQuantity(0);
            setLocation("");

            onAdded();
        } catch (err: never) {
            setError(err.message || "Unknown error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ marginBottom: 16 }}>
            <h3>Add Inventory Item</h3>
            <input
                placeholder="SKU"
                value={sku}
                onChange={e => setSku(e.target.value)}
            />
            <input
                placeholder="Name"
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <input
                type="number"
                placeholder="Quantity"
                value={quantity}
                onChange={e => setQuantity(+e.target.value)}
            />
            <input
                placeholder="Location"
                value={location}
                onChange={e => setLocation(e.target.value)}
            />
            <button onClick={submit} disabled={loading}>
                {loading ? "Adding..." : "Add"}
            </button>
            {error && <div style={{ color: "red" }}>{error}</div>}
        </div>
    );
}
