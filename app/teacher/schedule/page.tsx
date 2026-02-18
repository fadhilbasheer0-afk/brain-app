import prisma from "@/lib/db";
import ScheduleForm from "@/components/ScheduleForm";
import { Calendar, Clock, MapPin, Trash2 } from "lucide-react";
import { revalidatePath } from "next/cache";

async function deleteScheduleAction(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await prisma.schedule.delete({ where: { id } });
    revalidatePath("/teacher/schedule");
}

import { BackButton } from "@/components/BackButton";

export default async function TeacherSchedulePage() {
    const schedules = await prisma.schedule.findMany({
        orderBy: { date: 'asc' },
        where: {
            date: { gte: new Date() }
        }
    });

    return (
        <div className="space-y-8">
            <BackButton />
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule Management</h2>
                <p className="text-sm text-gray-500">Plan upcoming classes and educational events.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <ScheduleForm />
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                        <h3 className="mb-6 font-semibold">Upcoming Agenda</h3>
                        <div className="space-y-4">
                            {schedules.length === 0 ? (
                                <p className="text-gray-500 text-sm">No upcoming events scheduled.</p>
                            ) : (
                                schedules.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0 dark:border-gray-800">
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center justify-center rounded-lg bg-blue-50 px-3 py-1 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                                <span className="text-xs font-bold uppercase">{new Date(item.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                                                <span className="text-lg font-bold">{new Date(item.date).getDate()}</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 dark:text-white">{item.title}</p>
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {item.startTime} {item.endTime !== "N/A" ? `- ${item.endTime}` : ""}
                                                    </span>
                                                    <span className="flex items-center gap-1 italic">
                                                        <MapPin className="h-3 w-3" />
                                                        {item.subject}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <form action={deleteScheduleAction}>
                                            <input type="hidden" name="id" value={item.id} />
                                            <button className="text-gray-400 hover:text-red-500 transition-colors">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </form>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
