import prisma from "@/lib/db";
import AddStudentForm from "@/components/AddStudentForm";
import { DeleteButton } from "@/components/DeleteButton";
import { deleteStudent } from "@/actions/teacher";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search, MoreVertical } from "lucide-react";

import { BackButton } from "@/components/BackButton";

export default async function StudentsPage() {
    const students = await prisma.student.findMany({
        include: { user: true },
        orderBy: { studentId: "asc" },
    });

    return (
        <div className="space-y-6">
            <BackButton />
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Student Directory</h2>
                <AddStudentForm />
            </div>

            {/* Search and Filter */}
            <div className="flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input placeholder="Search students by name or ID..." className="pl-10" />
                </div>
                <Button variant="outline">Filter</Button>
            </div>

            {/* Students Table */}
            <div className="rounded-xl border border-border bg-white overflow-hidden shadow-sm dark:bg-gray-900">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                            <tr>
                                <th className="px-6 py-4 font-medium">ID</th>
                                <th className="px-6 py-4 font-medium">Name</th>
                                <th className="px-6 py-4 font-medium">Grade</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {students.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                        No students found. Click "Add Student" to register one.
                                    </td>
                                </tr>
                            ) : (
                                students.map((student) => (
                                    <tr key={student.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{student.studentId}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-900 dark:text-white">{student.user.name}</span>
                                                <span className="text-xs text-gray-500">{student.user.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">{student.grade}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${student.status === "Active"
                                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                                : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                                                }`}>
                                                {student.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                                            <Button variant="ghost" size="icon">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                            <DeleteButton id={student.id} onDelete={deleteStudent} />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

