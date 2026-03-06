// UpdateItemForm.tsx


import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {InventoryItem} from "@/types.ts";
import {useState} from "react";
import {api} from "@/api.ts";


interface Props {
    item: InventoryItem;
    onUpdated: (updated: InventoryItem) => void;
    onClose: () => void;
}

export default function UpdateItemForm({ item, onUpdated, onClose }: Props) {
    const [quantity, setQuantity] = useState<number>(item.quantity);
    const [loading, setLoading] = useState(false);

    async function submit() {
        if (isNaN(quantity) || quantity < 0) return;

        setLoading(true);
        try {
            // Patch API to update quantity
            const updatedItem = await api<InventoryItem>(`/api/inventory/${item.id}`, {
                method: "PATCH",
                body: JSON.stringify({ delta: quantity - item.quantity }), // send delta
            });

            onUpdated(updatedItem);
        } catch (err) {
            console.error(err);
            alert("Failed to update item");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
                <h2 className="text-xl font-bold mb-4">Update Item</h2>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">SKU</label>
                    <Input value={item.sku} disabled />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <Input value={item.name} disabled />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Quantity</label>
                    <Input
                        type="number"
                        value={quantity}
                        onChange={(e: { target: { value: string; }; }) => setQuantity(parseInt(e.target.value))}
                        min={0}
                    />
                </div>

                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button onClick={submit} disabled={loading}>
                        {loading ? "Updating..." : "Update"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
