import { LiveClassCard } from "@/components/LiveClassCard";
import { RecordedClassCard } from "@/components/RecordedClassCard";
import { Button } from "@/components/ui/Button";
import { LogOut, Bell, FileText, Calendar, CheckCircle, MessageSquare, Clock } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { optimizedDb } from "@/lib/optimized-db";
import { LogoutButton } from "@/components/LogoutButton";
import { cookies } from "next/headers";
import DoubtBox from "@/components/DoubtBox";
import AssignmentForm from "@/components/AssignmentForm";
import MobileNav from "@/components/MobileNav";
import Logo from "@/components/Logo";

export default async function StudentDashboard() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("session_user_id")?.value;

    if (!userId) {
        redirect("/login");
    }

    // Use optimized database query with caching
    const dashboardData = await optimizedDb.getStudentDashboardData(userId);
    
    const { student, latestNotice, recordings, schedules, documents, doubts } = dashboardData;

    // Mock live classes (you can replace with real data)
    const liveClasses = [];
    const availableTests = []; // Add this if needed

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-20 mobile-safe-area">
            <MobileNav />
            {/* Mobile-Optimized Header */}
            <header className="sticky top-0 z-20 border-b border-border bg-white/80 px-4 py-3 backdrop-blur-md dark:bg-gray-900/80 mobile-header">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Logo />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">Student Portal</span>
                    </div>
                    <LogoutButton className="text-gray-500 hover:text-red-600 mobile-touch-target" />
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 py-6 mobile-container mobile-scroll">
                {/* Notice Board Banner */}
                {latestNotice && (
                    <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900/30 dark:bg-yellow-900/10 mobile-card mobile-slide-up">
                        <div className="flex items-start gap-3">
                            <div className="rounded-full bg-yellow-100 p-2 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-400">
                                <Bell className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-yellow-900 dark:text-yellow-400 text-sm">{latestNotice.title}</h3>
                                <p className="text-xs text-yellow-800 dark:text-yellow-300 mt-1 line-clamp-2">
                                    {latestNotice.content}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="space-y-12">
                    {/* 1. Live Section */}
                    <section id="live" className="mb-8">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                Live Classes
                                {liveClasses.length > 0 && (
                                    <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                                )}
                            </h2>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {liveClasses.length === 0 ? (
                                <div className="col-span-2 rounded-xl border border-dashed border-gray-200 p-6 text-center text-gray-400 mobile-card">
                                    <div className="text-sm">No classes live right now.</div>
                                </div>
                            ) : (
                                liveClasses.map((cls) => (
                                    <LiveClassCard
                                        key={cls.id}
                                        id={cls.id}
                                        isLive={true}
                                        title={cls.title}
                                        subject={cls.subject}
                                        teacher={cls.teacher}
                                        time="Started now"
                                    />
                                ))
                            )}
                        </div>
                    </section>

                    {/* 2. Schedule Section */}
                    <section id="schedule" className="rounded-2xl bg-blue-600 p-6 text-white shadow-xl shadow-blue-500/20 mb-8 mobile-card">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Upcoming Schedule
                            </h2>
                        </div>
                        <div className="grid gap-4 md:grid-cols-3">
                            {schedules.length === 0 ? (
                                <p className="text-blue-100 col-span-3 text-sm">No upcoming classes scheduled.</p>
                            ) : (
                                schedules.map((item: any) => (
                                    <div key={item.id} className="rounded-xl bg-blue-500/30 p-4 backdrop-blur-md border border-blue-400/30 mobile-card">
                                        <p className="text-base font-bold">{item.title}</p>
                                        <p className="text-sm text-blue-100 mt-1 opacity-80">{item.subject}</p>
                                        <div className="mt-3 flex items-center justify-between text-xs text-blue-50">
                                            <span className="flex items-center gap-1.5">
                                                <Clock className="h-3 w-3" />
                                                {item.startTime}
                                            </span>
                                            <span className="font-medium bg-white/20 px-2 py-1 rounded text-xs">
                                                {new Date(item.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    {/* 3. Recordings Section */}
                    <section id="records" className="mb-8">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Recordings</h2>
                            <Link href="#" className="text-sm text-blue-600 hover:underline mobile-touch-target">View All</Link>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {recordings.length === 0 ? (
                                <p className="text-gray-500 text-sm">No recordings available.</p>
                            ) : (
                                recordings.map((rec) => (
                                    <RecordedClassCard
                                        key={rec.id}
                                        id={rec.id}
                                        title={rec.title}
                                        subject={rec.subject}
                                        date={new Date(rec.date).toLocaleDateString()}
                                        duration={rec.duration}
                                        thumbnailColor="bg-indigo-500"
                                    />
                                ))
                            )}
                        </div>
                    </section>

                    {/* 4. Materials Section */}
                    <section id="materials" className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900 mb-8 mobile-card">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <FileText className="h-5 w-5 text-orange-500" />
                                Study Materials
                            </h2>
                        </div>
                        <div className="grid gap-3 md:grid-cols-2">
                            {documents.length === 0 ? (
                                <p className="text-gray-500 text-sm">No documents available.</p>
                            ) : (
                                documents.map((doc: any) => (
                                    <a
                                        key={doc.id}
                                        href={doc.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-between p-3 rounded-xl border border-gray-50 bg-gray-50/50 transition-all hover:border-blue-200 hover:bg-blue-50/50 dark:border-gray-800 dark:bg-gray-800/50 mobile-card mobile-touch-target"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-gray-600 shadow-sm group-hover:text-blue-600 dark:bg-gray-700">
                                                <FileText className="h-4 w-4" />
                                            </div>
                                            <div className="overflow-hidden flex-1">
                                                <p className="truncate text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600">{doc.title}</p>
                                                <p className="text-xs text-gray-500">Resource File</p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" className="mobile-touch-target">Download</Button>
                                    </a>
                                ))
                            )}
                        </div>
                    </section>

                    {/* 5. Results Section */}
                    <section id="results" className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900 mb-8 mobile-card">
                        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            My Exam Results
                        </h2>
                        <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
                            <div className="w-full overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 dark:bg-gray-800/50">
                                        <tr>
                                            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Test Title</th>
                                            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Subject</th>
                                            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Grade/Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                        {student.submissions?.length === 0 ? (
                                            <tr>
                                                <td colSpan={3} className="px-4 py-6 text-center text-sm text-gray-500">No results found.</td>
                                            </tr>
                                        ) : (
                                            (student.submissions as any[]).map((sub: any) => (
                                                <tr key={sub.id} className="hover:bg-gray-50 transition-colors dark:hover:bg-gray-800/30">
                                                    <td className="px-4 py-3 text-sm font-medium">{sub.test?.title || 'Test'}</td>
                                                    <td className="px-4 py-3 text-sm text-gray-500">{sub.test?.subject || 'N/A'}</td>
                                                    <td className="px-4 py-3">
                                                        <span className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ${sub.grade ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                            {sub.grade || "Pending"}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* 6. Ask Doubt Section */}
                    <section id="ask-doubt" className="mb-8">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-3">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Submit Assignment</h2>
                                <AssignmentForm studentId={student.id} availableTests={availableTests} />
                            </div>
                            <div className="space-y-3">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Ask a Doubt</h2>
                                <DoubtBox studentId={student.id} />
                            </div>
                        </div>
                    </section>

                    {/* 7. My Doubts Section */}
                    <section id="doubts" className="rounded-2xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900 mb-8 mobile-card">
                        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                            <MessageSquare className="h-5 w-5 text-purple-500" />
                            Doubts History
                        </h2>
                        <div className="grid gap-3">
                            {doubts.length === 0 ? (
                                <p className="text-sm text-gray-500">No doubts posted yet.</p>
                            ) : (
                                doubts.map((doubt: any) => (
                                    <div key={doubt.id} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/30 mobile-card">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1">
                                                <p className="text-sm font-semibold text-gray-900 dark:text-white">{doubt.question}</p>
                                                {doubt.answer && (
                                                    <div className="mt-3 pl-4 border-l-2 border-green-500">
                                                        <p className="text-xs font-bold text-green-600 uppercase">Teacher's Answer:</p>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{doubt.answer}</p>
                                                    </div>
                                                )}
                                            </div>
                                            <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold uppercase ${doubt.answer ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                                {doubt.answer ? 'Resolved' : 'Pending'}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
