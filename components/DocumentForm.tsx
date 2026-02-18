"use client";

import { useActionState } from "react";
import { uploadDocumentAction } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Upload } from "lucide-react";

export default function DocumentForm() {
    const [state, formAction, isPending] = useActionState(uploadDocumentAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Upload Study Material</h3>
            <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Document Title</Label>
                    <Input id="title" name="title" placeholder="e.g. Physics Notes - Chapter 1" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="url">Document URL</Label>
                    <Input id="url" name="url" placeholder="https://example.com/notes.pdf" required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="size">File Size (optional)</Label>
                        <Input id="size" name="size" placeholder="e.g. 2.4 MB" />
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

                {state?.error && <p className="text-sm text-red-500">{state.error}</p>}
                {state?.success && <p className="text-sm text-green-500">Document uploaded successfully!</p>}

                <Button className="w-full" disabled={isPending}>
                    <Upload className="mr-2 h-4 w-4" /> {isPending ? "Uploading..." : "Upload Document"}
                </Button>
            </form>
        </div>
    );
}
