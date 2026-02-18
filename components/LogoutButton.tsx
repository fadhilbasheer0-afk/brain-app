"use client";

import { logoutAction } from "@/actions/auth";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function LogoutButton({ className }: { className?: string }) {
    return (
        <Button
            variant="ghost"
            className={className}
            onClick={() => logoutAction()}
        >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
        </Button>
    );
}
