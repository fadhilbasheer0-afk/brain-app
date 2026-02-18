"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Trash2, Loader2 } from "lucide-react";

interface DeleteButtonProps {
    id: string | number;
    onDelete: (id: any) => Promise<any>;
}

export function DeleteButton({ id, onDelete }: DeleteButtonProps) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this item?")) return;

        setIsDeleting(true);
        try {
            await onDelete(id);
        } catch (error) {
            alert("Failed to delete");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-100" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
        </Button>
    );
}
