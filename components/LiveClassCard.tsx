"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Play, Calendar, Clock } from "lucide-react";
import Link from "next/link";

interface LiveClassCardProps {
    id: string;
    title: string;
    subject: string;
    teacher: string;
    time: string;
    isLive?: boolean;
}

export function LiveClassCard({ id, title, subject, teacher, time, isLive = false }: LiveClassCardProps) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className={`relative overflow-hidden rounded-xl border p-6 transition-all ${isLive
                ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-900/10"
                : "border-border bg-card dark:bg-gray-800"
                }`}
        >
            {isLive && (
                <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                        Live Now
                    </span>
                </div>
            )}

            <div className="mb-4">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {subject}
                </span>
            </div>

            <h3 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">with {teacher}</p>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    {!isLive && (
                        <>
                            <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>Today</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{time}</span>
                            </div>
                        </>
                    )}
                </div>

                {isLive ? (
                    <Link href={`/student/watch?type=live&id=${id}`}>
                        <Button
                            size="lg"
                            className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/20"
                        >
                            <Play className="mr-2 h-4 w-4 fill-current" /> Join Class
                        </Button>
                    </Link>
                ) : (
                    <Button size="lg" className="w-full sm:w-auto">
                        Notify Me
                    </Button>
                )}
            </div>
        </motion.div>
    );
}
