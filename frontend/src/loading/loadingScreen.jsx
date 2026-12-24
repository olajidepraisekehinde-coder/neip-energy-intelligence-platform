import { Activity, Zap } from "lucide-react";

export default function LoadingScreen() {
    return (
        <div className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-[#172C2A] px-5">

            <div className="w-full max-w-md text-center">

                <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-500/10">
                    <Zap size={32} className="text-emerald-400" />
                </div>

                <h1 className="text-3xl font-bold tracking-[0.2em] text-[#F5F8F6]">
                    NEIP
                </h1>

                <p className="mt-3 text-sm font-medium tracking-wide text-emerald-400">
                    NIGERIA ENERGY INTELLIGENCE PLATFORM
                </p>

                <p className="mt-5 text-sm text-slate-400">
                    Understanding Nigeria's energy landscape.
                </p>

                <div className="mx-auto mt-12 flex w-fit items-center gap-3">
                    <Activity
                        size={18}
                        className="animate-pulse text-emerald-400"
                    />

                    <span className="text-sm text-slate-300">
                        Preparing your dashboard...
                    </span>
                </div>

                <div className="mx-auto mt-5 h-1 w-56 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-1/3 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-emerald-400" />
                </div>

                <p className="mt-16 text-[10px] font-medium tracking-[0.25em] text-slate-500">
                    POWERING INSIGHTS THROUGH DATA
                </p>

            </div>
        </div>
    );
}