"use client";

import { useState } from "react";
import { endLiveClassAction } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { StopCircle, Loader2 } from "lucide-react";

export function EndClassButton({ id }: { id: string }) {
    const [isPending, setIsPending] = useState(false);

    const handleEnd = async () => {
        if (!confirm("Are you sure you want to end this live class?")) return;
        setIsPending(true);
        try {
            await endLiveClassAction(id);
        } catch (error) {
            alert("Failed to end class");
        } finally {
            setIsPending(false);
        }
    };

    return (
        <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600" onClick={handleEnd} disabled={isPending}>
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <StopCircle className="h-4 w-4 mr-2" />}
            End Class
        </Button>
    );
}
