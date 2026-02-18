"use client";

import { useActionState } from "react";
import { createNotice } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Bell } from "lucide-react";

export default function NoticeForm() {
    const [state, formAction, isPending] = useActionState(createNotice, null);

    return (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Post New Notice</h3>
            <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" name="title" placeholder="Notice Headline" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <textarea
                        name="content"
                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Write your announcement..."
                        required
                    ></textarea>
                </div>

                {state?.error && <p className="text-sm text-red-500">{state.error}</p>}
                {state?.success && <p className="text-sm text-green-500">Notice posted successfully!</p>}

                <Button className="w-full" disabled={isPending}>
                    <Bell className="mr-2 h-4 w-4" /> {isPending ? "Publishing..." : "Publish Notice"}
                </Button>
            </form>
        </div>
    );
}
