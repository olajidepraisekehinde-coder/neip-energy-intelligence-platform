function SkeletonLoader({ type = "card", count = 1 }) {

    if (type === "card") {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {Array.from({ length: count }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl bg-[#F5F8F6] border border-[#DCE7DF] p-5 animate-pulse"
                    >
                        <div className="h-3 w-24 bg-[#DCE7DF] rounded mb-5" />
                        <div className="h-8 w-20 bg-[#DCE7DF] rounded mb-3" />
                        <div className="h-3 w-32 bg-[#DCE7DF] rounded" />
                    </div>
                ))}
            </div>
        );
    }

    if (type === "chart") {
        return (
            <div className="rounded-xl bg-[#F5F8F6] border border-[#DCE7DF] p-6 animate-pulse">
                <div className="h-5 w-48 bg-[#DCE7DF] rounded mb-6" />

                <div className="flex items-end gap-3 h-64">
                    {[45, 70, 55, 90, 65, 80, 50, 75].map((height, index) => (
                        <div
                            key={index}
                            className="flex-1 bg-[#DCE7DF] rounded-t-md"
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
            </div>
        );
    }

    if (type === "map") {
        return (
            <div className="rounded-xl bg-[#F5F8F6] border border-[#DCE7DF] p-6 animate-pulse">
                <div className="h-5 w-40 bg-[#DCE7DF] rounded mb-5" />

                <div className="h-72 sm:h-96 bg-[#DCE7DF] rounded-lg flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full border-4 border-[#13845B]/20 border-t-[#13845B] animate-spin" />
                </div>
            </div>
        );
    }

    return null;
}

export default SkeletonLoader;