import DoubtReplyForm from "@/components/DoubtReplyForm";
import { MessageSquare, HelpCircle, CheckCircle } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { supabase } from "@/lib/supabase";

export default async function TeacherDoubtsPage() {
    // Fetch doubts from Supabase
    const { data: doubts, error } = await supabase
        .from('doubts')
        .select(`
            *,
            student:students(
                *,
                user:users(*)
            )
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching doubts:', error);
    }

    const openDoubts = doubts?.filter(d => d.status === "Open") || [];
    const resolvedDoubts = doubts?.filter(d => d.status === "Resolved") || [];

    return (
        <div className="space-y-8">
            <BackButton />
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Doubt Management</h2>
                <p className="text-sm text-gray-500">Answer student questions and clarify concepts.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Open Doubts */}
                <section className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                        <HelpCircle className="h-5 w-5 text-orange-500" />
                        Unanswered Questions ({openDoubts.length})
                    </h3>
                    <div className="space-y-4">
                        {openDoubts.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center bg-white dark:bg-gray-900 dark:border-gray-800">
                                <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                                <p className="text-gray-500">All caught up! No open doubts.</p>
                            </div>
                        ) : (
                            openDoubts.map((doubt: any) => (
                                <DoubtReplyForm key={doubt.id} doubt={doubt} />
                            ))
                        )}
                    </div>
                </section>

                {/* Resolved History */}
                <section className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        Resolved History
                    </h3>
                    <div className="space-y-4">
                        {resolvedDoubts.length === 0 ? (
                            <p className="text-center text-gray-500 py-8 italic">No resolved doubts yet.</p>
                        ) : (
                            resolvedDoubts.map((doubt: any) => (
                                <div key={doubt.id} className="rounded-xl border border-border bg-gray-50 p-5 dark:bg-gray-800/30">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-gray-400">RESOLVED • {doubt.student?.user?.name || 'Unknown'}</span>
                                    </div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2 italic">Q: "{doubt.question}"</p>
                                    <div className="rounded-lg bg-white p-3 text-sm text-gray-600 dark:bg-gray-900 dark:text-gray-300 border border-border">
                                        <span className="font-bold text-blue-600">A:</span> {doubt.answer}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
