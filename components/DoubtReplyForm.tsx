"use client";

import { useActionState } from "react";
import { Button } from "./ui/Button";
import { replyToDoubtAction } from "@/actions/teacher";
import { Send, CheckCircle } from "lucide-react";

interface Doubt {
    id: string;
    student: {
        user: {
            name: string;
        };
    };
    question: string;
    answer?: string | null;
    status: string;
}

export default function DoubtReplyForm({ doubt }: { doubt: Doubt }) {
    const [state, formAction, isPending] = useActionState(replyToDoubtAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-5 shadow-sm dark:bg-gray-900">
            <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-tighter">Student: {doubt.student.user.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${doubt.status === 'Open' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                        {doubt.status}
                    </span>
                </div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">"{doubt.question}"</p>
            </div>

            <form action={formAction} className="space-y-3">
                <input type="hidden" name="id" value={doubt.id} />
                <textarea
                    name="answer"
                    placeholder="Provide your answer or advice here..."
                    defaultValue={doubt.answer || ""}
                    className="w-full min-h-[80px] rounded-lg border border-border bg-gray-50 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                    required
                />
                <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2 h-10"
                    disabled={isPending}
                >
                    <Send className="h-4 w-4" />
                    {isPending ? "Sending..." : (doubt.answer ? "Update Answer" : "Send Answer")}
                </Button>
                {state?.success && (
                    <p className="text-xs text-green-600 text-center flex items-center justify-center gap-1">
                        <CheckCircle className="h-3 w-3" /> Answer saved!
                    </p>
                )}
                {state?.error && (
                    <p className="text-xs text-red-500 text-center">{state.error}</p>
                )}
            </form>
        </div>
    );
}
