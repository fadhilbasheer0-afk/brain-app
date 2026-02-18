import { createNotice, deleteNotice } from "@/actions/teacher";
import NoticeForm from "@/components/NoticeForm";
import { DeleteButton } from "@/components/DeleteButton";
import { Button } from "@/components/ui/Button";
import { BackButton } from "@/components/BackButton";
import { supabase } from "@/lib/supabase";

export default async function NoticesPage() {
    const { data: notices, error } = await supabase
        .from('notices')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching notices:', error);
    }

    return (
        <div className="space-y-6">
            <BackButton className="mb-2" />
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Post Notice Form */}
                <div className="lg:col-span-1">
                    <NoticeForm />
                </div>

                {/* Notice List */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Active Notices</h2>
                    <div className="space-y-4">
                        {(!notices || notices.length === 0) ? (
                            <p className="text-gray-500">No notices posted yet.</p>
                        ) : (
                            notices.map((notice: any) => (
                                <div key={notice.id} className="relative rounded-lg border border-border bg-yellow-50 p-6 dark:bg-yellow-900/10 dark:border-yellow-900/30">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{notice.title}</h3>
                                            <p className="mt-1 text-gray-700 dark:text-gray-300">{notice.content}</p>
                                            <span className="mt-3 block text-xs text-gray-500">
                                                {new Date(notice.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <DeleteButton id={notice.id} onDelete={deleteNotice} />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
