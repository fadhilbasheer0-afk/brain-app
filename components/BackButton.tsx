"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface BackButtonProps {
    className?: string;
    label?: string;
}

export function BackButton({ className, label = "Back" }: BackButtonProps) {
    const router = useRouter();

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className={cn("gap-1 pl-2 text-gray-400 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white", className)}
        >
            <ChevronLeft className="h-4 w-4" />
            <span className="text-sm font-medium">{label}</span>
        </Button>
    );
}
