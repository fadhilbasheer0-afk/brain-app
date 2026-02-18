"use client";

import { Play, Volume2, Maximize, ExternalLink } from "lucide-react";

interface VideoPlayerProps {
    url?: string;
    isLive?: boolean;
    title?: string;
}

export function VideoPlayer({ url, isLive = false, title }: VideoPlayerProps) {
    // Helper to detect YouTube links
    const getEmbedUrl = (url?: string) => {
        if (!url) return null;
        if (url.includes("youtube.com/watch?v=")) {
            return url.replace("watch?v=", "embed/");
        }
        if (url.includes("youtu.be/")) {
            return url.replace("youtu.be/", "youtube.com/embed/");
        }
        return url;
    };

    const embedUrl = getEmbedUrl(url);
    const isYouTube = url?.includes("youtube") || url?.includes("youtu.be");

    return (
        <div className="space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10">
                {!url ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                        <div className="text-center">
                            <div className="mb-4 flex justify-center">
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                                    <Play className="h-8 w-8 text-white fill-white ml-1" />
                                </div>
                            </div>
                            <p className="text-gray-400">
                                {isLive ? "Waiting for teacher to start stream..." : "No video URL provided."}
                            </p>
                        </div>
                    </div>
                ) : isYouTube ? (
                    <iframe
                        src={`${embedUrl}?autoplay=1&rel=0`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                    />
                ) : (
                    <video
                        src={url}
                        controls
                        autoPlay
                        className="h-full w-full"
                    />
                )}

                {/* Live Indicator Overlay (Only if URL is missing or for custom styling) */}
                {isLive && !isYouTube && (
                    <div className="absolute top-4 left-4 z-10">
                        <span className="flex items-center gap-1.5 rounded bg-red-600 px-2 py-0.5 text-xs font-bold uppercase text-white">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white"></span>
                            Live
                        </span>
                    </div>
                )}
            </div>

            {title && (
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
                    {url && (
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            Open Original <ExternalLink className="h-4 w-4" />
                        </a>
                    )}
                </div>
            )}
        </div>
    );
}
