"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlayCircle, Video, User, FileText } from "lucide-react";
import { clsx } from "clsx";
import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { motion } from "framer-motion";

export default function MobileNav() {
    const pathname = usePathname();

    const navItems = [
        { name: "Home", href: "/student", icon: Home },
        { name: "Live", href: "/student#live", icon: Video },
        { name: "Records", href: "/student#records", icon: PlayCircle },
        { name: "Materials", href: "/student#materials", icon: FileText },
    ];

    const handleNavPress = async () => {
        if (Capacitor.isNativePlatform()) {
            await Haptics.impact({ style: ImpactStyle.Light });
        }
    };

    return (
        <nav className="fixed bottom-0 left-0 z-50 flex w-full border-t border-border bg-white/80 px-4 py-2 backdrop-blur-md dark:bg-gray-900/80 lg:hidden mobile-safe-area">
            <div className="flex w-full items-center justify-around">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <motion.div
                            key={item.name}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                href={item.href}
                                onClick={handleNavPress}
                                className={clsx(
                                    "flex flex-col items-center gap-1 p-2 transition-colors mobile-touch-target",
                                    isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-500 hover:text-blue-600 dark:text-gray-400"
                                )}
                            >
                                <item.icon className="h-6 w-6" />
                                <span className="text-[10px] font-medium">{item.name}</span>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>
        </nav>
    );
}
