"use client";

import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface AuthCardProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
    className?: string;
}

export function AuthCard({ children, title, subtitle, className }: AuthCardProps) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={cn(
                    "w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-800",
                    className
                )}
            >
                <div className="p-8">
                    <div className="mb-6 text-center">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h1>
                        {subtitle && <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
                    </div>
                    {children}
                </div>
            </motion.div>
        </div>
    );
}
