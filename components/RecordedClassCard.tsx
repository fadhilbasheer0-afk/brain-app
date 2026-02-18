"use client";

import { motion } from "framer-motion";
import { PlayCircle, Clock } from "lucide-react";
import Link from "next/link";

interface RecordedClassCardProps {
    id: string;
    title: string;
    subject: string;
    date: string;
    duration: string;
    thumbnailColor?: string;
}

export function RecordedClassCard({
    id,
    title,
    subject,
    date,
    duration,
    thumbnailColor = "bg-blue-500",
}: RecordedClassCardProps) {
    return (
        <Link href={`/student/watch?type=recording&id=${id}`}>
            <motion.div
                whileHover={{ y: -2 }}
                className="group cursor-pointer overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50 dark:bg-gray-800"
            >
                {/* Thumbnail Placeholder */}
                <div className={`aspect-video w-full ${thumbnailColor} relative flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
                    <PlayCircle className="h-12 w-12 text-white opacity-80 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:opacity-100" />
                    <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                        {duration}
                    </span>
                </div>

                <div className="p-4">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-semibold text-primary">{subject}</span>
                        <span className="text-xs text-muted-foreground">{date}</span>
                    </div>
                    <h4 className="line-clamp-2 text-base font-semibold text-gray-900 group-hover:text-primary dark:text-white">
                        {title}
                    </h4>
                </div>
            </motion.div>
        </Link>
    );
}
