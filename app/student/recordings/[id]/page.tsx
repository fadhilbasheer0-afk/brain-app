"use client";

import { VideoPlayer } from "@/components/VideoPlayer";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Download, FileText, Share2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation"; // Mock usage

export default function RecordedClassPage() {
    // In a real app, we would use params to fetch data
    // const params = useParams();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            <header className="sticky top-0 z-10 border-b border-border bg-white/80 px-6 py-4 backdrop-blur-md dark:bg-gray-900/80">
                <div className="mx-auto flex max-w-5xl items-center gap-4">
                    <Link href="/student">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                        Chemistry: Organic Compounds (Recorded)
                    </h1>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-8">
                <VideoPlayer />

                <div className="mt-8 grid gap-8 md:grid-cols-3">
                    {/* Class Details */}
                    <div className="md:col-span-2 space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">About this Session</h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                In this session, we cover the fundamentals of organic compounds, including hydrocarbons, functional groups, and isomerism. Make sure to download the worksheet before watching the second half.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-3">Topics Covered</h3>
                            <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-400">
                                <li>Introduction to Carbon chains</li>
                                <li>Alkanes, Alkenes, Alkynes</li>
                                <li>IUPAC Naming conventions</li>
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar / Resources */}
                    <div className="space-y-6">
                        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <h3 className="font-semibold mb-4">Resources</h3>
                            <div className="space-y-3">
                                <Button variant="outline" className="w-full justify-start gap-2">
                                    <FileText className="h-4 w-4" /> Lecture Slides.pdf
                                </Button>
                                <Button variant="outline" className="w-full justify-start gap-2">
                                    <Download className="h-4 w-4" /> Worksheet.docx
                                </Button>
                            </div>
                        </div>

                        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <h3 className="font-semibold mb-4">Actions</h3>
                            <Button className="w-full gap-2 mb-3">
                                <Share2 className="h-4 w-4" /> Share with Classmates
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
