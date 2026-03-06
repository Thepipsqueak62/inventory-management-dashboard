import { useEffect, useState } from "react";
import Login from "./components/asdasd/Login";
import Signup from "./components/asdasd/Signup";
import InventoryTable from "./components/asdasd/InventoryTable";
import UpdateItemForm from "./components/asdasd/UpdateItemForm";
import { api } from "./api";
import type { InventoryItem } from "./types";
import { io, Socket } from "socket.io-client";
import AddItemForm from "@/components/asdasd/AddItemForum.tsx";

export default function App() {
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [tokenPresent, setTokenPresent] = useState(!!localStorage.getItem("token"));
    const [showSignup, setShowSignup] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);


    function handleDelete(id: number) {
        if (!confirm("Are you sure you want to delete this item?")) return;

        api(`/api/inventory/${id}`, { method: "DELETE" })
            .then(() => {
                setItems((prev) => prev.filter((i) => i.id !== id));
            })
            .catch((err) => {
                console.error(err);
                alert("Failed to delete item");
            });
    }
    async function loadInventory() {
        try {
            const data = await api<InventoryItem[]>("/api/inventory");
            setItems(data);
        } catch {
            localStorage.removeItem("token");
            setTokenPresent(false);
        }
    }

    useEffect(() => {
        if (!tokenPresent) return;

        loadInventory();

        const socket: Socket = io("http://localhost:3001", {
            auth: { token: localStorage.getItem("token") },
        });

        // Live updates with safe checks
        socket.on("inventory_updated", (updatedItem: InventoryItem | undefined) => {
            if (!updatedItem || updatedItem.id === undefined) return;

            setItems((prev) => {
                const idx = prev.findIndex((i) => i.id === updatedItem.id);
                if (idx >= 0) {
                    const copy = [...prev];
                    copy[idx] = { ...copy[idx], ...updatedItem };
                    return copy;
                }
                return [...prev, updatedItem]; // add new item
            });
        });

        return () => socket.disconnect();
    }, [tokenPresent]);

    if (!tokenPresent) {
        return (
            <div className="p-6 max-w-md mx-auto">
                {showSignup ? (
                    <Signup onSuccess={() => setTokenPresent(true)} />
                ) : (
                    <Login onSuccess={() => setTokenPresent(true)} />
                )}
                <button
                    onClick={() => setShowSignup(!showSignup)}
                    className="mt-4 text-sm text-blue-500 underline hover:text-blue-700"
                >
                    {showSignup ? "Have an account? Login" : "No account? Sign Up"}
                </button>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Inventory Dashboard</h1>

            {/* Add new item */}
            <AddItemForm onAdded={loadInventory} />

            {/* Update item modal */}
            {editingItem && (
                <UpdateItemForm
                    item={editingItem}
                    onUpdated={(updated) => {
                        setItems((prev) =>
                            prev.map((i) => (i.id === updated.id ? updated : i))
                        );
                        setEditingItem(null);
                    }}
                    onClose={() => setEditingItem(null)}
                />
            )}

            {/* Inventory table */}
            <InventoryTable
                items={items}
                onEdit={(item) => setEditingItem(item)}
                onDelete={handleDelete}
            />
        </div>
    );
}
