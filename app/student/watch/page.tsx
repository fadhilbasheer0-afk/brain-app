import { VideoPlayer } from "@/components/VideoPlayer";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, User, Calendar, BookOpen } from "lucide-react";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { supabase } from "@/lib/supabase";

export default async function WatchPage({
    searchParams
}: {
    searchParams: { type?: string; id?: string }
}) {
    const { type, id } = await searchParams;

    if (!type || !id) {
        redirect("/student");
    }

    let videoData = null;

    if (type === "live") {
        const { data } = await supabase
            .from('live_classes')
            .select('*')
            .eq('id', id)
            .single();
        videoData = data;
    } else if (type === "recording") {
        const { data } = await supabase
            .from('recordings')
            .select('*')
            .eq('id', id)
            .single();
        videoData = data;
    }

    if (!videoData) {
        return (
            <div className="flex h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6 dark:bg-gray-950">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Video not found</h1>
                <Link href="/student">
                    <Button variant="outline">Back to Dashboard</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            <header className="sticky top-0 z-10 border-b border-border bg-white/80 px-6 py-4 backdrop-blur-md dark:bg-gray-900/80">
                <div className="mx-auto flex max-w-6xl items-center justify-between">
                    <BackButton />
                    <div className="flex items-center gap-2">
                        {type === "live" && (
                            <span className="flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase text-red-600 dark:bg-red-900/50 dark:text-red-400">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600"></span>
                                Live
                            </span>
                        )}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-6 py-8">
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <VideoPlayer
                            url={(videoData as any).url}
                            isLive={type === "live"}
                            title={videoData.title}
                        />

                        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <div className="mb-6 flex flex-wrap gap-4 border-b border-gray-100 pb-6 dark:border-gray-800">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <User className="h-4 w-4" />
                                    <span>Teacher: {(videoData as any).teacher || "Administrator"}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <BookOpen className="h-4 w-4" />
                                    <span>Subject: {videoData.subject}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <Calendar className="h-4 w-4" />
                                    <span>Date: {('date' in videoData) ? new Date(videoData.date).toLocaleDateString() : 'Today'}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900 dark:text-white">Class Description</h3>
                                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                                    Welcome to this session on {videoData.subject}. In this class, we cover
                                    "{videoData.title}" in detail. Make sure to have your notes ready and
                                    participate in the discussion.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <h3 className="mb-4 font-bold text-gray-900 dark:text-white">Quick Tasks</h3>
                            <div className="space-y-3">
                                <Button variant="outline" className="w-full justify-start gap-2">
                                    <BookOpen className="h-4 w-4" /> Download Resources
                                </Button>
                                <Link href="/student#doubts" className="w-full">
                                    <Button variant="outline" className="w-full justify-start gap-2 mt-3">
                                        Ask a Doubt
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <h3 className="mb-4 font-bold text-gray-900 dark:text-white">Help & Support</h3>
                            <p className="text-xs text-gray-500">
                                If you're experiencing issues with the video playback, please refresh the page or
                                check your internet connection.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
