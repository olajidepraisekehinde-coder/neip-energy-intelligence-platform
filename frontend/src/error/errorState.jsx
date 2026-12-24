import { AlertTriangle, RefreshCw, WifiOff, Zap } from "lucide-react";

export default function ErrorState(
    {
        title = "Energy Data Temporarily Unavailable",
        message = "We couldn't retrieve the latest energy intelligence data. This may be due to a temporary network or server interruption.",
        onRetry, }) {
    return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-lg text-center">

                <div className="flex items-center justify-center gap-2 mb-8">
                    <Zap size={22} className="text-[#D6A84B]" />
                    <span className="font-bold tracking-widest text-[#F5F8F6]">
                        NEIP
                    </span>
                </div>

                <div className="relative w-28 h-28 mx-auto mb-7 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-red-500/50 animate-pulse" />

                    <div className="relative w-20 h-20 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
                        <WifiOff size={34} className="text-red-500" />

                        <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center">
                            <AlertTriangle size={15} className="text-amber-500" />
                        </span>
                    </div>
                </div>

                <span className="text-xs font-semibold tracking-[0.2em] text-red-500 uppercase">
                    Data Connection Interrupted
                </span>

                <h2 className="text-xl sm:text-2xl font-bold text-[#F5F8F6] mt-3 mb-3">
                    {title}
                </h2>

                <p className="text-sm text-[#64756D] leading-relaxed max-w-md mx-auto">
                    {message}
                </p>

                <div className="mt-7 p-4 rounded-xl bg-[#F5F8F6] border border-[#DCE7DF]">
                    <p className="text-xs text-[#64756D]">
                        The energy data service did not respond.
                        Please check your connection and try again.
                    </p>
                </div>

                {onRetry && (
                    <button
                        onClick={onRetry}
                        className="mt-7 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#13845B] text-white text-sm font-semibold hover:bg-[#106B49] transition-colors">
                        <RefreshCw size={16} />
                        Try Again
                    </button>
                )}

            </div>
        </div>
    );
}
