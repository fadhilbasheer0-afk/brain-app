"use client";

import { useActionState } from "react";
import { startLiveClassAction } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Cast, Mic, Video } from "lucide-react";

export default function LiveLauncherForm({ teacherName }: { teacherName: string }) {
    const [state, formAction, isPending] = useActionState(startLiveClassAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Launcher Configuration</h3>
            <form action={formAction} className="space-y-6">
                <input type="hidden" name="teacher" value={teacherName} />
                <div className="space-y-2">
                    <Label htmlFor="title">Live Class Title</Label>
                    <Input id="title" name="title" placeholder="e.g. Physics: Quantum Mechanics" required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" placeholder="Physics" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="grade">Grade</Label>
                        <select
                            id="grade"
                            name="grade"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            required
                        >
                            <option value="9th">Grade 9</option>
                            <option value="10th">Grade 10</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="url">Stream URL (YouTube / Zoom / Cloud Storage)</Label>
                    <Input id="url" name="url" placeholder="https://www.youtube.com/watch?v=..." required />
                </div>

                <div className="space-y-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                    <h3 className="font-semibold text-sm">Device Check</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-2">
                            <Mic className="h-4 w-4 text-green-500" /> Microphone OK
                        </div>
                        <div className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-green-500" /> Camera OK
                        </div>
                    </div>
                </div>

                {state?.error && <p className="text-sm text-red-500">{state.error}</p>}
                {state?.success && <p className="text-sm text-green-500">Live class started!</p>}

                <Button size="lg" className="w-full bg-red-600 hover:bg-red-700 text-white" disabled={isPending}>
                    <Cast className="mr-2 h-4 w-4" /> {isPending ? "Starting..." : "Go Live Now"}
                </Button>
            </form>
        </div>
    );
}
