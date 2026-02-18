"use client";

import { useActionState } from "react";
import { Button } from "./ui/Button";
import { postDoubtAction } from "@/actions/student";
import { MessageSquare, Send } from "lucide-react";

export default function DoubtBox({ studentId }: { studentId: string }) {
    const [state, formAction, isPending] = useActionState(postDoubtAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <div className="mb-4 flex items-center gap-2">
                <div className="rounded-full bg-purple-100 p-2 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                    <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">Ask a Doubt</h3>
            </div>

            <form action={formAction} className="space-y-3">
                <input type="hidden" name="studentId" value={studentId} />
                <textarea
                    name="question"
                    placeholder="Type your question here... (e.g., How to solve Q5 in Algebra?)"
                    className="w-full min-h-[100px] rounded-lg border border-border bg-gray-50 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-800 dark:text-white"
                    required
                />
                <Button
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white gap-2"
                    disabled={isPending}
                >
                    <Send className="h-4 w-4" />
                    {isPending ? "Sending..." : "Post Doubt"}
                </Button>
                {state?.success && (
                    <p className="text-xs text-green-600 text-center">Doubt posted successfully!</p>
                )}
                {state?.error && (
                    <p className="text-xs text-red-500 text-center">{state.error}</p>
                )}
            </form>
        </div>
    );
}
