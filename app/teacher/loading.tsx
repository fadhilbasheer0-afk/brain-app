export default function DashboardLoading() {
    return (
        <div className="space-y-8 animate-pulse">
            {/* Stats Grid Skeleton */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:bg-gray-900 dark:border-gray-800">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="h-3 w-24 bg-gray-200 rounded dark:bg-gray-800"></div>
                                <div className="mt-2 h-6 w-12 bg-gray-200 rounded dark:bg-gray-800"></div>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800"></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity Skeleton */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:bg-gray-900 dark:border-gray-800">
                <div className="mb-4 h-5 w-32 bg-gray-200 rounded dark:bg-gray-800"></div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-12 w-full bg-gray-100 rounded dark:bg-gray-800"></div>
                    ))}
                </div>
            </div>
        </div>
    );
}
