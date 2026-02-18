import {
    Users,
    Video,
    BookOpen,
    AlertCircle,
    MessageSquare,
    Calendar,
    FileText,
    ClipboardCheck,
    PlusCircle
} from "lucide-react";
import { optimizedDb } from "@/lib/optimized-db";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default async function TeacherDashboard() {
    // Use optimized database query with caching
    const dashboardStats = await optimizedDb.getTeacherDashboardData();
    
    const { studentCount, noticeCount, recordingCount, doubtCount, scheduleCount } = dashboardStats;

    const stats = [
        { label: "Total Students", value: studentCount.toString(), icon: Users, color: "text-blue-600 bg-blue-100" },
        { label: "Pending Doubts", value: doubtCount.toString(), icon: MessageSquare, color: "text-orange-600 bg-orange-100" },
        { label: "Total Recordings", value: recordingCount.toString(), icon: BookOpen, color: "text-purple-600 bg-purple-100" },
        { label: "Active Notices", value: noticeCount.toString(), icon: AlertCircle, color: "text-red-600 bg-red-100" },
    ];

    const quickActions = [
        { label: "Go Live", href: "/teacher/live", icon: Video, color: "bg-red-500" },
        { label: "Add Recording", href: "/teacher/recordings", icon: BookOpen, color: "bg-purple-500" },
        { label: "Schedule Class", href: "/teacher/schedule", icon: Calendar, color: "bg-blue-500" },
        { label: "Post Notice", href: "/teacher/notices", icon: AlertCircle, color: "bg-orange-500" },
        { label: "Upload Material", href: "/teacher/documents", icon: FileText, color: "bg-green-500" },
        { label: "Grade Papers", href: "/teacher/evaluation", icon: ClipboardCheck, color: "bg-indigo-500" },
    ];

    return (
        <div className="space-y-10 pb-10">
            {/* Header Section */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Overview</h2>
                <p className="text-sm text-gray-500">Manage your students and coaching activities from here.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{stat.label}</p>
                                <p className="mt-1 text-3xl font-black text-gray-900 dark:text-white">{stat.value}</p>
                            </div>
                            <div className={`rounded-xl p-3 ${stat.color}`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <section>
                <div className="mb-6 flex items-center gap-2">
                    <PlusCircle className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Quick Management</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {quickActions.map((action) => (
                        <Link key={action.label} href={action.href} className="group transition-transform hover:-translate-y-1">
                            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-white p-6 text-center shadow-sm dark:bg-gray-900 group-hover:border-blue-200 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-900/10 transition-all">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg ${action.color}`}>
                                    <action.icon className="h-6 w-6" />
                                </div>
                                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{action.label}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Bottom Grid */}
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Recent Activity */}
                <div className="lg:col-span-2 rounded-2xl border border-border bg-white p-8 shadow-sm dark:bg-gray-900">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Updates</h3>
                        <Button variant="ghost" size="sm">History</Button>
                    </div>
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-start gap-4 border-b border-gray-50 pb-6 last:border-0 last:pb-0 dark:border-gray-800">
                                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30">
                                    <AlertCircle className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">System notification</p>
                                    <p className="mt-1 text-sm text-gray-500">Your scheduled class for Grade 12th is starting in 30 minutes. Make sure to prepare your materials.</p>
                                    <p className="mt-2 text-[10px] font-medium uppercase tracking-widest text-gray-400">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Today's Schedule Sidebar */}
                <div className="rounded-2xl bg-gray-900 p-8 text-white shadow-xl">
                    <h3 className="mb-6 flex items-center gap-2 text-lg font-bold">
                        <Calendar className="h-5 w-5 text-blue-400" />
                        Today's Classes
                    </h3>
                    <div className="space-y-4">
                        {scheduleCount === 0 ? (
                            <p className="text-sm text-gray-400 italic">No classes scheduled for today.</p>
                        ) : (
                            <div className="rounded-xl bg-white/5 p-4 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Upcoming</p>
                                <p className="mt-1 font-bold">New Scheduled Session</p>
                                <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                                    <span>Today</span>
                                    <span className="rounded bg-blue-500/20 px-2 py-0.5 text-blue-400">{scheduleCount} active</span>
                                </div>
                            </div>
                        )}
                        <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">View Full Schedule</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
