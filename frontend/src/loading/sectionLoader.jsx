function SectionLoader({ type = "chart" }) {
    return (
        <div className="rounded-2xl bg-[#F5F8F6] border border-[#DCE7DF] p-5 animate-pulse">

            <div className="h-5 w-40 rounded bg-[#D5E1DA] mb-6" />

            {type === "map" && (
                <div className="h-72 sm:h-96 rounded-xl bg-[#DCE7DF] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-16 w-16 rounded-full border-4 border-[#13845B]/20 border-t-[#13845B] animate-spin" />
                    </div>
                </div>
            )}

            {type === "chart" && (
                <div className="h-64 flex items-end gap-3">
                    {[45, 70, 55, 90, 65, 80, 50, 75].map((height, index) => (
                        <div
                            key={index}
                            className="flex-1 rounded-t-lg bg-[#D5E1DA]"
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
            )}

            {type === "ranking" && (
                <div className="space-y-5">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div key={item} className="flex items-center gap-4">
                            <div className="h-9 w-9 rounded-full bg-[#D5E1DA]" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-1/3 rounded bg-[#D5E1DA]" />
                                <div className="h-2 w-full rounded bg-[#D5E1DA]" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default SectionLoader;