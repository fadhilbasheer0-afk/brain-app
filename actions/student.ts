"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function submitAssignmentAction(prevState: any, formData: FormData) {
    const studentId = formData.get("studentId") as string;
    const testId = formData.get("testId") as string;
    const fileUrl = formData.get("fileUrl") as string;

    if (!studentId || !testId || !fileUrl) {
        return { error: "All fields are required." };
    }

    try {
        await prisma.assignmentSubmission.create({
            data: {
                studentId,
                testId,
                fileUrl,
            },
        });
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to submit assignment:", error);
        return { error: "Failed to submit assignment." };
    }
}

export async function postDoubtAction(prevState: any, formData: FormData) {
    const studentId = formData.get("studentId") as string;
    const question = formData.get("question") as string;

    if (!studentId || !question) {
        return { error: "Question cannot be empty." };
    }

    try {
        await prisma.doubt.create({
            data: {
                studentId,
                question,
            },
        });
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to post doubt:", error);
        return { error: "Failed to post doubt." };
    }
}
