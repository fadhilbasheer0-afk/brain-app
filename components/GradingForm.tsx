"use client";

import { useActionState } from "react";
import { Button } from "./ui/Button";
import { gradeSubmissionAction } from "@/actions/teacher";
import { CheckCircle, ExternalLink } from "lucide-react";

interface Submission {
    id: string;
    student: {
        user: {
            name: string;
        };
    };
    test: {
        title: string;
    };
    fileUrl: string;
    submittedAt: Date;
    grade?: string | null;
}

export default function GradingForm({ submission }: { submission: Submission }) {
    const [state, formAction, isPending] = useActionState(gradeSubmissionAction, null);

    return (
        <div className="rounded-lg border border-border bg-gray-50 p-4 dark:bg-gray-800/50">
            <div className="mb-4 flex items-start justify-between">
                <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{submission.student.user.name}</p>
                    <p className="text-xs text-gray-500">{submission.test.title} • {new Date(submission.submittedAt).toLocaleDateString()}</p>
                </div>
                <a
                    href={submission.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                >
                    View Work <ExternalLink className="h-3 w-3" />
                </a>
            </div>

            <form action={formAction} className="space-y-3">
                <input type="hidden" name="id" value={submission.id} />

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-gray-400">Grade (A, B, 90%, etc.)</label>
                        <input
                            name="grade"
                            placeholder="Grade"
                            defaultValue={submission.grade || ""}
                            className="w-full rounded border border-border bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-gray-400">Feedback (Optional)</label>
                        <input
                            name="feedback"
                            placeholder="Well done!"
                            className="w-full rounded border border-border bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
                        />
                    </div>
                </div>

                <Button
                    className="w-full h-9 bg-blue-600 hover:bg-blue-700 text-white gap-2 text-xs"
                    disabled={isPending}
                >
                    <CheckCircle className="h-3.5 w-3.5" />
                    {isPending ? "Updating..." : (submission.grade ? "Update Grade" : "Assign Grade")}
                </Button>

                {state?.success && (
                    <p className="text-[10px] text-green-600 text-center">Grade updated!</p>
                )}
                {state?.error && (
                    <p className="text-[10px] text-red-500 text-center">{state.error}</p>
                )}
            </form>
        </div>
    );
}
