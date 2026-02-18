"use client";

import { useActionState } from "react";
import { Button } from "./ui/Button";
import { submitAssignmentAction } from "@/actions/student";
import { Upload, CheckCircle } from "lucide-react";

interface Test {
    id: string;
    title: string;
    subject: string;
}

export default function AssignmentForm({
    studentId,
    availableTests
}: {
    studentId: string,
    availableTests: Test[]
}) {
    const [state, formAction, isPending] = useActionState(submitAssignmentAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <div className="mb-4 flex items-center gap-2">
                <div className="rounded-full bg-green-100 p-2 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                    <Upload className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">Submit Assignment</h3>
            </div>

            <form action={formAction} className="space-y-4">
                <input type="hidden" name="studentId" value={studentId} />

                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select Test/Assignment</label>
                    <select
                        name="testId"
                        required
                        className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
                    >
                        <option value="">Choose one...</option>
                        {availableTests.map((test) => (
                            <option key={test.id} value={test.id}>
                                {test.subject}: {test.title}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">File Link (Google Drive/Dropbox)</label>
                    <input
                        name="fileUrl"
                        type="url"
                        placeholder="https://link-to-your-work.pdf"
                        className="w-full rounded-lg border border-border bg-gray-50 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
                        required
                    />
                </div>

                <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
                    disabled={isPending}
                >
                    <CheckCircle className="h-4 w-4" />
                    {isPending ? "Submitting..." : "Submit Now"}
                </Button>

                {state?.success && (
                    <p className="text-xs text-green-600 text-center">Submitted successfully!</p>
                )}
                {state?.error && (
                    <p className="text-xs text-red-500 text-center">{state.error}</p>
                )}
            </form>
        </div>
    );
}
