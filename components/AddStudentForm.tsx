"use client";

import { useActionState, useState } from "react";
import { addStudent } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { UserPlus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AddStudentForm() {
    const [state, formAction, isPending] = useActionState(addStudent, null);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setIsOpen(!isOpen)} variant={isOpen ? "secondary" : "default"}>
                <UserPlus className="mr-2 h-4 w-4" /> {isOpen ? "Cancel" : "Add Student"}
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-4 rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold">Register New Student</h3>
                            <form action={formAction} className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" name="name" placeholder="John Doe" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="studentId">Student ID</Label>
                                    <Input id="studentId" name="studentId" placeholder="STU-2024-XXX" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="grade">Grade/Course</Label>
                                    <Input id="grade" name="grade" placeholder="Class 10" required />
                                </div>

                                <div className="md:col-span-2">
                                    {state?.error && <p className="mb-2 text-sm text-red-500">{state.error}</p>}
                                    {state?.success && <p className="mb-2 text-sm text-green-500">Student added successfully!</p>}

                                    <Button className="w-full" disabled={isPending}>
                                        <Plus className="mr-2 h-4 w-4" /> {isPending ? "Registering..." : "Register Student"}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
