"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

export async function createNotice(prevState: any, formData: FormData) {
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title || !content) {
        return { error: "Title and content are required." };
    }

    try {
        const { error } = await supabase
            .from('notices')
            .insert({
                title,
                content,
            });

        if (error) throw error;
        
        revalidatePath("/teacher/notices");
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to create notice:", error);
        return { error: "Failed to create notice." };
    }
}

export async function addStudent(prevState: any, formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const grade = formData.get("grade") as string;
    const studentId = formData.get("studentId") as string;

    if (!name || !email || !grade || !studentId) {
        return { error: "All fields are required." };
    }

    try {
        // Create User first
        const { data: user, error: userError } = await supabase
            .from('users')
            .insert({
                name,
                email,
                password: "password123", // Default password
                role: "student",
            })
            .select()
            .single();

        if (userError || !user) throw userError || new Error("Failed to create user");

        // Create Student profile
        const { error: studentError } = await supabase
            .from('students')
            .insert({
                user_id: user.id,
                student_id: studentId,
                grade,
            });

        if (studentError) throw studentError;

        revalidatePath("/teacher/students");
        return { success: true };
    } catch (error) {
        console.error("Failed to add student:", error);
        return { error: "Failed to add student." };
    }
}

export async function deleteNotice(id: number) {
    try {
        const { error } = await supabase
            .from('notices')
            .delete()
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/notices");
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete notice:", error);
        return { error: "Failed to delete notice." };
    }
}

export async function deleteStudent(studentId: string) {
    try {
        // Get student to find user_id
        const { data: student } = await supabase
            .from('students')
            .select('user_id')
            .eq('id', studentId)
            .single();

        if (student?.user_id) {
            // Delete the user (this will cascade delete the student)
            const { error } = await supabase
                .from('users')
                .delete()
                .eq('id', student.user_id);

            if (error) throw error;
        }

        revalidatePath("/teacher/students");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete student:", error);
        return { error: "Failed to delete student." };
    }
}

export async function uploadDocumentAction(prevState: any, formData: FormData) {
    const title = formData.get("title") as string;
    const url = formData.get("url") as string;
    const size = formData.get("size") as string;
    const grade = formData.get("grade") as string;

    if (!title || !url) return { error: "Title and URL are required" };

    try {
        const { error } = await supabase
            .from('documents')
            .insert({ 
                title, 
                url, 
                grade: grade || "10th", 
                size: size || "Unknown" 
            });

        if (error) throw error;
        
        revalidatePath("/teacher/documents");
        return { success: true };
    } catch (error) {
        console.error("Failed to upload document:", error);
        return { error: "Failed to upload document." };
    }
}

export async function deleteDocumentAction(id: string) {
    try {
        const { error } = await supabase
            .from('documents')
            .delete()
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/documents");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete document:", error);
        return { error: "Failed to delete document." };
    }
}

export async function createTestAction(prevState: any, formData: FormData) {
    const title = formData.get("title") as string;
    const subject = formData.get("subject") as string;
    const grade = formData.get("grade") as string;

    if (!title || !subject || !grade) return { error: "All fields are required" };

    try {
        const { error } = await supabase
            .from('tests')
            .insert({ title, subject, grade });

        if (error) throw error;
        
        revalidatePath("/teacher/evaluation");
        return { success: true };
    } catch (error) {
        console.error("Failed to create test:", error);
        return { error: "Failed to create test." };
    }
}

export async function deleteTestAction(id: string) {
    try {
        const { error } = await supabase
            .from('tests')
            .delete()
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/evaluation");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete test:", error);
        return { error: "Failed to delete test." };
    }
}

export async function uploadRecordingAction(prevState: any, formData: FormData) {
    const title = formData.get("title") as string;
    const subject = formData.get("subject") as string;
    const url = formData.get("url") as string;
    const grade = formData.get("grade") as string;
    const duration = formData.get("duration") as string;

    if (!title || !subject || !url) return { error: "Title, Subject and URL are required" };

    try {
        const { error } = await supabase
            .from('recordings')
            .insert({ 
                title, 
                subject, 
                url, 
                grade: grade || "10th", 
                duration: duration || "0h 0m" 
            });

        if (error) throw error;
        
        revalidatePath("/teacher/recordings");
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to upload recording:", error);
        return { error: "Failed to upload recording." };
    }
}

export async function deleteRecordingAction(id: string) {
    try {
        const { error } = await supabase
            .from('recordings')
            .delete()
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/recordings");
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete recording:", error);
        return { error: "Failed to delete recording." };
    }
}

export async function startLiveClassAction(prevState: any, formData: FormData) {
    const title = formData.get("title") as string;
    const subject = formData.get("subject") as string;
    const url = formData.get("url") as string;
    const grade = formData.get("grade") as string;

    if (!title || !subject) return { error: "Missing fields" };

    try {
        const { error } = await supabase
            .from('live_classes')
            .insert({
                title,
                subject,
                url: url || "",
                grade: grade || "10th",
                status: "Live",
                start_time: new Date().toISOString(),
            });

        if (error) throw error;
        
        revalidatePath("/teacher/live");
        return { success: true };
    } catch (error) {
        console.error("Failed to start live class:", error);
        return { error: "Failed to start live class." };
    }
}

export async function endLiveClassAction(id: string) {
    try {
        const { error } = await supabase
            .from('live_classes')
            .update({ status: "Ended" })
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/live");
        return { success: true };
    } catch (error) {
        console.error("Failed to end live class:", error);
        return { error: "Failed to end live class." };
    }
}

export async function gradeSubmissionAction(prevState: any, formData: FormData) {
    const id = formData.get("id") as string;
    const grade = formData.get("grade") as string;
    const feedback = formData.get("feedback") as string;

    if (!id || !grade) return { error: "ID and Grade are required" };

    try {
        const { error } = await supabase
            .from('submissions')
            .update({ grade, feedback })
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/evaluation");
        return { success: true };
    } catch (error) {
        console.error("Failed to grade submission:", error);
        return { error: "Failed to grade submission." };
    }
}

export async function replyToDoubtAction(prevState: any, formData: FormData) {
    const id = formData.get("id") as string;
    const answer = formData.get("answer") as string;

    if (!id || !answer) return { error: "ID and Answer are required" };

    try {
        const { error } = await supabase
            .from('doubts')
            .update({
                answer,
                status: "Resolved",
                resolved_at: new Date().toISOString(),
            })
            .eq('id', id);

        if (error) throw error;
        
        revalidatePath("/teacher/doubts");
        return { success: true };
    } catch (error) {
        console.error("Failed to reply to doubt:", error);
        return { error: "Failed to reply to doubt." };
    }
}

export async function createScheduleAction(prevState: any, formData: FormData) {
    const title = formData.get("title") as string;
    const subject = formData.get("subject") as string;
    const date = formData.get("date") as string;
    const startTime = formData.get("startTime") as string;
    const grade = formData.get("grade") as string;

    if (!title || !subject || !date || !startTime) return { error: "Required fields missing" };

    try {
        const { error } = await supabase
            .from('schedules')
            .insert({
                title,
                subject,
                date,
                start_time: startTime,
                grade: grade || "10th",
            });

        if (error) throw error;
        
        revalidatePath("/teacher/schedule");
        revalidatePath("/student");
        return { success: true };
    } catch (error) {
        console.error("Failed to create schedule:", error);
        return { error: "Failed to create schedule." };
    }
}
