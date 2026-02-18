import { uploadDocumentAction, deleteDocumentAction } from "@/actions/teacher";
import DocumentForm from "@/components/DocumentForm";
import { DeleteButton } from "@/components/DeleteButton";
import { FileText } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { supabase } from "@/lib/supabase";

export default async function DocumentsPage() {
    // Fetch documents from Supabase
    const { data: documents, error } = await supabase
        .from('documents')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching documents:', error);
    }

    return (
        <div className="space-y-8">
            <BackButton />
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Study Materials</h2>
                    <p className="text-sm text-gray-500">Upload notes, worksheets, and PDFs.</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <DocumentForm />
                </div>

                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold">Uploaded Documents</h3>
                    {(!documents || documents.length === 0) ? (
                        <p className="text-gray-500 text-sm">No documents uploaded yet.</p>
                    ) : (
                        documents.map((doc: any) => (
                            <div key={doc.id} className="flex items-center justify-between rounded-lg border border-border bg-white p-4 shadow-sm dark:bg-gray-900">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{doc.title}</h3>
                                        <p className="text-sm text-gray-500">{doc.size} • {new Date(doc.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <a href={doc.url} target="_blank" rel="noopener noreferrer">
                                        <FileText className="h-5 w-5 text-blue-500 hover:text-blue-600" />
                                    </a>
                                    <DeleteButton id={doc.id} onDelete={deleteDocumentAction} />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

