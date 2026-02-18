"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { supabase } from "@/lib/supabase";

export async function loginAction(prevState: any, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string; // in real app, hash this!
    const role = formData.get("role") as string;

    console.log("Login attempt:", { email, role });

    // Find user in Supabase
    const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

    if (error || !user || user.password !== password || user.role !== role) {
        return { error: "Invalid credentials" };
    }

    // Create session with persistent cookies
    const cookieStore = await cookies();
    
    // Set secure, persistent cookies
    cookieStore.set("session_user_id", user.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30, // 30 days - much longer persistence
        path: '/',
        // Add these for better mobile app compatibility
        priority: 'high',
        partitioned: false
    });
    
    cookieStore.set("session_role", user.role, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: '/',
        priority: 'high',
        partitioned: false
    });

    // Add user info cookie for easier access
    cookieStore.set("session_user_name", user.name, {
        httpOnly: false, // Allow client-side access for display
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: '/',
        priority: 'high',
        partitioned: false
    });

    console.log("Session created for user:", user.id, user.role);

    if (user.role === "student") {
        redirect("/student");
    } else {
        redirect("/teacher");
    }
}

export async function registerAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const studentId = formData.get("studentId") as string; // Optional, only for students

    // Check if user exists
    const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .single();

    if (existingUser) {
        return { error: "User already exists" };
    }

    // Create User
    const { data: user, error } = await supabase
        .from('users')
        .insert({
            email,
            password, // Hash this in production!
            name,
            role,
        })
        .select()
        .single();

    if (error || !user) {
        return { error: "Failed to create user" };
    }

    // If student, create student profile
    if (role === "student") {
        const { error: studentError } = await supabase
            .from('students')
            .insert({
                user_id: user.id,
                student_id: studentId || `STU-${Math.floor(Math.random() * 10000)}`,
                grade: "10th", // Default for now
            });

        if (studentError) {
            return { error: "Failed to create student profile" };
        }
    }

    console.log("User registered:", user.id);

    redirect("/login");
}

export async function logoutAction() {
    const cookieStore = await cookies();
    
    // Clear all session cookies
    cookieStore.delete("session_user_id");
    cookieStore.delete("session_role");
    cookieStore.delete("session_user_name");
    
    // Also clear with expired date to ensure they're removed
    cookieStore.set("session_user_id", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0, // Expire immediately
        path: '/',
        expires: new Date(0) // Set to past date
    });
    
    cookieStore.set("session_role", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
        expires: new Date(0)
    });
    
    cookieStore.set("session_user_name", "", {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
        expires: new Date(0)
    });
    
    console.log("User logged out, session cleared");
    
    redirect("/login");
}

// New function to check current session
export async function getCurrentSession() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("session_user_id")?.value;
    const userRole = cookieStore.get("session_role")?.value;
    const userName = cookieStore.get("session_user_name")?.value;

    if (!userId || !userRole) {
        return null;
    }

    try {
        // Verify user still exists in database
        const { data: user, error } = await supabase
            .from('users')
            .select('id, email, name, role')
            .eq('id', userId)
            .single();

        if (error || !user || user.role !== userRole) {
            // Session is invalid, clear it
            await logoutAction();
            return null;
        }

        return {
            user,
            role: userRole,
            name: userName || user.name
        };
    } catch (error) {
        console.error("Session validation error:", error);
        return null;
    }
}
