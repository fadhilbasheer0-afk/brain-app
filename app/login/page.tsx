"use client";

import { useState, useActionState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthCard } from "@/components/AuthCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { MobileOptimization } from "@/components/MobileOptimization";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { useSession } from "@/components/SessionProvider";

import { loginAction } from "@/actions/auth";

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, isLoading } = useSession();
    const [role, setRole] = useState<"student" | "teacher">("student");
    const [state, formAction, isPending] = useActionState(loginAction, null);
    
    // Redirect if user is already logged in
    useEffect(() => {
        if (!isLoading && user) {
            const redirect = searchParams.get('redirect');
            if (user.role === 'student') {
                router.push(redirect || '/student');
            } else {
                router.push(redirect || '/teacher');
            }
        }
    }, [user, isLoading, router, searchParams]);

    // Show loading state while checking session
    if (isLoading) {
        return (
            <MobileOptimization>
                <div className="flex min-h-screen items-center justify-center p-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Checking session...</p>
                    </div>
                </div>
            </MobileOptimization>
        );
    }

    // Don't render login form if user is logged in (redirect will happen)
    if (user) {
        return null;
    }

    return (
        <MobileOptimization>
            <div className="flex min-h-screen items-center justify-center p-4">
                <AuthCard
                    title={role === "student" ? "Welcome Back, Student" : "Teacher Portal"}
                    subtitle={
                        role === "student"
                            ? "Enter your details to access your classes."
                            : "Secure login for faculty and administration."
                    }
                >
            <div className="mb-6 flex rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
                <button
                    className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${role === "student"
                        ? "bg-white text-gray-900 shadow dark:bg-gray-700 dark:text-white"
                        : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        }`}
                    onClick={() => setRole("student")}
                >
                    <GraduationCap className="h-4 w-4" />
                    Student
                </button>
                <button
                    className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${role === "teacher"
                        ? "bg-white text-gray-900 shadow dark:bg-gray-700 dark:text-white"
                        : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        }`}
                    onClick={() => setRole("teacher")}
                >
                    <School className="h-4 w-4" />
                    Teacher
                </button>
            </div>

            <form action={formAction} className="space-y-4">
                <input type="hidden" name="role" value={role} />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={role}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                    >
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                placeholder={role === "student" ? "student@example.com" : "teacher@example.com"}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" name="password" type="password" required />
                        </div>
                    </motion.div>
                </AnimatePresence>

                {state?.error && (
                    <p className="text-sm text-red-500 text-center">{state.error}</p>
                )}

                <Button className="w-full" type="submit" disabled={isPending}>
                    {isPending ? "Logging in..." : "Log In"}
                </Button>
            </form>

                </AuthCard>
            </div>
        </MobileOptimization>
    );
}
