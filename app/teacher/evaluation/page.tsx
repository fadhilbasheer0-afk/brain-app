import { createTestAction, deleteTestAction } from "@/actions/teacher";
import TestForm from "@/components/TestForm";
import { DeleteButton } from "@/components/DeleteButton";
import { CheckCircle, Calculator, Clock, Star } from "lucide-react";
import GradingForm from "@/components/GradingForm";
import { BackButton } from "@/components/BackButton";
import { supabase } from "@/lib/supabase";

export default async function EvaluationPage() {
    
    // Fetch tests from Supabase
    const { data: tests, error: testsError } = await supabase
        .from('tests')
        .select('*')
        .order('created_at', { ascending: false });

    if (testsError) {
        console.error('Error fetching tests:', testsError);
    }

    // Fetch submissions from Supabase
    const { data: submissions, error: submissionsError } = await supabase
        .from('submissions')
        .select(`
            *,
            student:students(
                *,
                user:users(*)
            ),
            test:tests(*)
        `)
        .order('submitted_at', { ascending: false })
        .limit(10);

    if (submissionsError) {
        console.error('Error fetching submissions:', submissionsError);
    }

    const pendingSubmissions = submissions?.filter((s: any) => !s.grade) || [];
    const gradedSubmissions = submissions?.filter((s: any) => s.grade) || [];

    return (
        <div className="space-y-8">
            <BackButton />
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Evaluation & Assignments</h2>
                    <p className="text-sm text-gray-500">Track student performance and grade submissions.</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <TestForm />
                </div>

                <div className="lg:col-span-2 space-y-8">
                    {/* Pending Submissions */}
                    <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                        <h3 className="mb-4 flex items-center gap-2 font-semibold">
                            <Clock className="h-5 w-5 text-orange-500" />
                            Pending Evaluation ({pendingSubmissions.length})
                        </h3>
                        {pendingSubmissions.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-8 text-center bg-gray-50 rounded-lg dark:bg-gray-800/30">
                                <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
                                <p className="text-sm text-gray-500">All submissions graded!</p>
                            </div>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2">
                                {pendingSubmissions.map((sub: any) => (
                                    <GradingForm key={sub.id} submission={sub} />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Recently Graded */}
                    {gradedSubmissions.length > 0 && (
                        <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                            <h3 className="mb-4 flex items-center gap-2 font-semibold">
                                <Star className="h-5 w-5 text-yellow-500" />
                                Recently Graded
                            </h3>
                            <div className="space-y-4">
                                {gradedSubmissions.map((sub: any) => (
                                    <div key={sub.id} className="flex items-center justify-between border-b border-gray-50 pb-3 last:border-0 dark:border-gray-800">
                                        <div>
                                            <p className="text-sm font-medium">{sub.student?.user?.name || 'Unknown'}</p>
                                            <p className="text-xs text-gray-400">{sub.test?.title || 'Test'} • {new Date(sub.submitted_at).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                                {sub.grade}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Created Tests */}
                    <div className="rounded-xl border border-border bg-white p-6 shadow-sm dark:bg-gray-900">
                        <h3 className="mb-4 font-semibold">Manage Tests</h3>
                        <div className="space-y-4">
                            {(!tests || tests.length === 0) ? (
                                <p className="text-gray-500 text-sm">No tests created yet.</p>
                            ) : (
                                tests.map((test: any) => (
                                    <div key={test.id} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0 dark:border-gray-800">
                                        <div>
                                            <p className="font-medium">{test.title}</p>
                                            <p className="text-xs text-gray-500">{test.subject} • {test.grade} • {new Date(test.created_at).toLocaleDateString()}</p>
                                        </div>
                                        <DeleteButton id={test.id} onDelete={deleteTestAction} />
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
