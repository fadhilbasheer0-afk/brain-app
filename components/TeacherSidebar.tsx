"use client";

import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Users,
    Video,
    FileVideo,
    FileText,
    ClipboardCheck,
    Bell,
    LogOut,
    Settings,
    Calendar,
    MessageSquare
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { LogoutButton } from "@/components/LogoutButton";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/teacher" },
    { icon: Users, label: "Students", href: "/teacher/students" },
    { icon: Video, label: "Go Live", href: "/teacher/live" },
    { icon: Calendar, label: "Schedule", href: "/teacher/schedule" },
    { icon: FileVideo, label: "Recordings", href: "/teacher/recordings" },
    { icon: FileText, label: "Documents", href: "/teacher/documents" },
    { icon: MessageSquare, label: "Doubts", href: "/teacher/doubts" },
    { icon: ClipboardCheck, label: "Evaluation", href: "/teacher/evaluation" },
    { icon: Bell, label: "Notice Board", href: "/teacher/notices" },
];

export function TeacherSidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden h-screen w-64 flex-col border-r border-border bg-white dark:bg-gray-900 md:flex">
            <div className="flex h-16 items-center border-b border-border px-6">
                <span className="text-lg font-bold text-gray-900 dark:text-white">Admin Portal</span>
            </div>

            <nav className="flex-1 space-y-1 p-4">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={isActive ? "secondary" : "ghost"}
                                className={cn("w-full justify-start gap-3", isActive && "font-semibold")}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.label}
                            </Button>
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-border p-4">
                <LogoutButton className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50" />
            </div>
        </aside>
    );
}
