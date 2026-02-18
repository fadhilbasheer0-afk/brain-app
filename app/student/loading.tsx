export default function StudentLoading() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-20">
            <header className="sticky top-0 z-10 border-b border-border bg-white/80 px-6 py-4 backdrop-blur-md dark:bg-gray-900/80">
                <div className="mx-auto flex max-w-5xl items-center justify-between animate-pulse">
                    <div className="h-6 w-32 bg-gray-200 rounded dark:bg-gray-800"></div>
                    <div className="h-8 w-20 bg-gray-200 rounded dark:bg-gray-800"></div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-8 space-y-8 animate-pulse">
                {/* Notice Banner */}
                <div className="h-24 w-full rounded-lg bg-yellow-50/50 border border-yellow-100 dark:bg-yellow-900/10"></div>

                {/* Live Section */}
                <div className="space-y-4">
                    <div className="h-6 w-24 bg-gray-200 rounded dark:bg-gray-800"></div>
                    <div className="h-48 w-full rounded-xl bg-gray-200 dark:bg-gray-800"></div>
                </div>

                {/* Recordings */}
                <div className="space-y-4">
                    <div className="h-6 w-32 bg-gray-200 rounded dark:bg-gray-800"></div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-40 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
