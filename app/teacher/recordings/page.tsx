import prisma from "@/lib/db";
import { addRecordingAction, deleteRecordingAction } from "@/actions/teacher";
import RecordingForm from "@/components/RecordingForm";
import { DeleteButton } from "@/components/DeleteButton";
import { FileVideo, Edit } from "lucide-react";
import { Button } from "@/components/ui/Button";

import { BackButton } from "@/components/BackButton";

export default async function RecordingsPage() {
    const recordings = await prisma.recording.findMany({
        orderBy: { date: "desc" }
    });

    return (
        <div className="space-y-8">
            <BackButton />
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recordings Library</h2>
                    <p className="text-sm text-gray-500">Manage and upload recorded lectures.</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <RecordingForm />
                </div>

                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold">Available Recordings</h3>
                    {recordings.length === 0 ? (
                        <p className="text-gray-500 text-sm">No recordings added yet.</p>
                    ) : (
                        recordings.map((rec) => (
                            <div key={rec.id} className="flex items-center justify-between rounded-lg border border-border bg-white p-4 shadow-sm dark:bg-gray-900">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                                        <FileVideo className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{rec.title}</h3>
                                        <p className="text-sm text-gray-500">{rec.subject} • {rec.duration} • {new Date(rec.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <DeleteButton id={rec.id} onDelete={deleteRecordingAction} />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

