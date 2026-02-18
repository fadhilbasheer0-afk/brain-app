import LiveLauncherForm from "@/components/LiveLauncherForm";
import { EndClassButton } from "@/components/EndClassButton";
import { Video, Clock } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { supabase } from "@/lib/supabase";

export default async function LiveLauncherPage() {
    // Fetch live classes from Supabase
    const { data: liveClasses, error } = await supabase
        .from('live_classes')
        .select('*')
        .eq('status', 'Live')
        .order('start_time', { ascending: false });

    if (error) {
        console.error('Error fetching live classes:', error);
    }

    return (
        <div className="space-y-6">
            <BackButton />
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1 space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Start Live Class</h2>
                        <p className="text-gray-500">Configure your session details and go live.</p>
                    </div>
                    <LiveLauncherForm teacherName="Dr. Smith" />
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-lg font-bold">Active Live Sessions</h3>
                    {(!liveClasses || liveClasses.length === 0) ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center dark:border-gray-700 dark:bg-gray-900/50">
                            <Video className="mx-auto h-8 w-8 text-gray-400" />
                            <p className="mt-2 text-gray-500">No active live sessions.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {liveClasses.map((cls) => (
                                <div key={cls.id} className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50 p-6 shadow-sm dark:bg-red-900/10 dark:border-red-900/30">
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                                <Video className="h-6 w-6" />
                                            </div>
                                            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                            </span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white">{cls.title}</h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{cls.subject} • Started {new Date(cls.start_time).toLocaleTimeString()}</p>
                                        </div>
                                    </div>
                                    <EndClassButton id={cls.id} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
