"use client";

import { useActionState } from "react";
import { createTestAction } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Plus } from "lucide-react";

export default function TestForm() {
    const [state, formAction, isPending] = useActionState(createTestAction, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Create New Test</h3>
            <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Test Title</Label>
                    <Input id="title" name="title" placeholder="e.g. Unit Test 1: Algebra" required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" placeholder="Math" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="grade">Grade</Label>
                        <Input id="grade" name="grade" placeholder="Class 10" required />
                    </div>
                </div>

                {state?.error && <p className="text-sm text-red-500">{state.error}</p>}
                {state?.success && <p className="text-sm text-green-500">Test created successfully!</p>}

                <Button className="w-full" disabled={isPending}>
                    <Plus className="mr-2 h-4 w-4" /> {isPending ? "Creating..." : "Create Test"}
                </Button>
            </form>
        </div>
    );
}
