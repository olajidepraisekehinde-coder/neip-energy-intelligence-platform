import { Zap, Activity, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="mt-12 shadow-2xl border-t border-emerald-900/10 bg-[#172C2A] text-slate-300">

            <div className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8">

                <div className="grid grid-cols-2 gap-10 lg:grid-cols-3 px-4">

                    <div className="col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15">
                                <Zap size={22} className="text-emerald-400" />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold tracking-wider text-white">
                                    NEIP
                                </h2>
                                <p className="text-[10px] tracking-widest text-emerald-400">
                                    ENERGY INTELLIGENCE
                                </p>
                            </div>
                        </div>
                        <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
                            Understanding Nigeria's energy landscape through
                            data, geographical intelligence and meaningful insights.
                        </p>
                    </div>

                    <div className="">
                        <h3 className="mb-5 text-sm font-semibold text-white">
                            Explore
                        </h3>

                        <div className="flex flex-col gap-3 text-sm">
                            <Link to="/" className="transition hover:text-emerald-400">
                                Dashboard
                            </Link>

                            <Link to="/overview" className="transition hover:text-emerald-400">
                                Overview
                            </Link>

                            <Link to="/states" className="transition hover:text-emerald-400">
                                State Intelligence
                            </Link>

                            <Link to="/projects" className="transition hover:text-emerald-400">
                                Energy Projects
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-5 text-sm font-semibold text-white">
                            Platform Information
                        </h3>

                        <div className="space-y-4 text-sm text-slate-400">
                            <div className="flex items-center gap-3">
                                <MapPin size={17} className="text-emerald-400" />
                                Nigeria
                            </div>

                            <div className="flex items-center gap-3">
                                <Activity size={17} className="text-emerald-400" />
                                Energy Data Intelligence
                            </div>
                        </div>

                    </div>
                    <div className="col-span-2 lg:col-span-1 text-center mt-5 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3">
                        <p className="text-xs leading-5 text-amber-300">
                            Demo data — not official statistics.
                        </p>
                    </div>

                </div>

                <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} Nigeria Energy Intelligence Platform.
                    </p>

                    <p>
                        POWERING INSIGHTS THROUGH DATA
                    </p>
                </div>

            </div>
        </footer>
    );
}