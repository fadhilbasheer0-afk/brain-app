import { TeacherSidebar } from "@/components/TeacherSidebar";

export default function TeacherLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
            <TeacherSidebar />
            <div className="flex-1 overflow-y-auto">
                <header className="flex h-16 items-center justify-between border-b border-border bg-white px-8 dark:bg-gray-900">
                    <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                            T
                        </div>
                    </div>
                </header>
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
