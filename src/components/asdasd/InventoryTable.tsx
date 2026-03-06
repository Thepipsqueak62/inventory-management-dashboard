// InventoryTable.tsx
import React from "react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import type {InventoryItem} from "@/types.ts";

interface Props {
    items: InventoryItem[];
    onEdit: (item: InventoryItem) => void;
    onDelete: (id:number) => void;
}

const InventoryTable: React.FC<Props> = ({ items, onEdit,onDelete }) => {
    return (
        <Table className="mt-6">
            <TableHeader>
                <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.map((item: InventoryItem) => (
                    <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.sku}</TableCell>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.location}</TableCell>
                        <TableCell>
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => onEdit(item)}>
                                    Update
                                </Button>
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => onDelete(item.id)}
                                >
                                    Delete
                                </Button>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};

export default InventoryTable;
