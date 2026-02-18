"use client";

import { useActionState } from "react";
import { Button } from "./ui/Button";
import { createScheduleAction } from "@/actions/teacher";
import { Calendar, Plus } from "lucide-react";

export default function ScheduleForm() {
    const [state, formAction, isPending] = useActionState(createScheduleAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <div className="mb-6 flex items-center gap-2">
                <div className="rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <Calendar className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">Add to Schedule</h3>
            </div>

            <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Class/Event Title</label>
                    <input
                        name="title"
                        placeholder="e.g. Weekly Math Quiz"
                        className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</label>
                    <input
                        name="subject"
                        placeholder="e.g. Physics"
                        className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</label>
                        <input
                            name="date"
                            type="date"
                            className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Start Time</label>
                        <input
                            name="startTime"
                            placeholder="10:00 AM"
                            className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">End Time (Optional)</label>
                    <input
                        name="endTime"
                        placeholder="11:30 AM"
                        className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                    />
                </div>

                <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2 py-6 text-base"
                    disabled={isPending}
                >
                    <Plus className="h-5 w-5" />
                    {isPending ? "Adding..." : "Add Schedule"}
                </Button>

                {state?.success && (
                    <p className="text-sm text-green-600 text-center">Schedule added successfully!</p>
                )}
                {state?.error && (
                    <p className="text-sm text-red-500 text-center">{state.error}</p>
                )}
            </form>
        </div>
    );
}
