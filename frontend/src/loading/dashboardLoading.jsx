
import { Activity, Zap, Database } from "lucide-react";

export default function DashboardLoading() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4">
            <div className="w-full max-w-md text-center">

                {/* Branding */}
                <div className="flex items-center justify-center gap-2 mb-10">
                    <Zap size={25} className="text-white" />
                    <span className="text-xl font-bold tracking-widest text-white">
                        NEIP
                    </span>
                </div>

                {/* Animated energy icon */}
                <div className="relative flex items-center justify-center w-32 h-32 mx-auto mb-8">

                    <div className="absolute inset-0 rounded-full border border-[#13845B]/20 animate-ping" />

                    <div className="absolute inset-3 rounded-full border border-[#13845B]/40 animate-pulse" />

                    <div className="relative w-20 h-20 rounded-full bg-[#172C2A] flex items-center justify-center shadow-xl shadow-[#13845B]/20">
                        <Activity
                            size={36}
                            className="text-[#D6A84B] animate-pulse"
                        />
                    </div>
                </div>

                {/* Loading message */}
                <h2 className="text-xl sm:text-2xl font-bold text-[#F5F8F6] mb-3">
                    Synchronising Energy Intelligence
                </h2>

                <p className="text-sm text-[#F5F8F6] leading-relaxed max-w-sm mx-auto">
                    Retrieving energy indicators, state-level statistics
                    and project records across Nigeria.
                </p>

                {/* Animated progress bar */}
                <div className="mt-8 h-1.5 w-full rounded-full bg-[#D5E1DA] overflow-hidden">
                    <div className="h-full w-1/3 rounded-full bg-[#13845B] animate-loading" />
                </div>

                <div className="flex items-center justify-center gap-2 mt-5 text-xs text-[#64756D]">
                    <Database size={14} />
                    <span>Connecting to the energy data service...</span>
                </div>

            </div>
        </div>
    );
}

;
