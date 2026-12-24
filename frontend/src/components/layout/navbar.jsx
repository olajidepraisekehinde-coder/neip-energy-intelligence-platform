import { CalendarDays, ChevronDown, Activity, Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
    const date = new Date()
    const year = date.getFullYear()
    return (
        <header className="flex min-h-20 items-center justify-between gap-3 shadow-2xl bg-slate-950 text-white px-4 py-3 sm:px-6 lg:px-8">

            <div className="flex min-w-0 items-center gap-3 justify-center">

                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                    aria-label="Open navigation menu" >
                    <Menu size={23} />
                </button>

                <div className="min-w-0 px-5">
                    <h1 className="truncate text-base font-bold tracking-tight text-white sm:text-xl">
                        Energy Overview
                    </h1>

                    <p className="mt-1 hidden text-sm text-white sm:block">
                        Nigeria's energy landscape at a glance
                    </p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 sm:rounded-xl sm:px-4 sm:py-2.5">

                    <CalendarDays
                        size={17}
                        className="shrink-0 text-emerald-600" />

                    <div>
                        <p className="hidden text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:block">
                            Reporting Year
                        </p>

                        <p className="text-xs font-semibold text-slate-800 sm:text-sm">
                            {year}
                        </p>
                    </div>

                    <ChevronDown
                        size={14}
                        className="hidden text-slate-400 sm:block"
                    />
                </div>

                <div className="hidden items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 lg:flex">
                    <Activity size={17} className="text-emerald-600" />

                    <span className="text-xs font-semibold text-emerald-700">
                        Energy Intelligence
                    </span>
                </div>
            </div>
        </header>
    );
}