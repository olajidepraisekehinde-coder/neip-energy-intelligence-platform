import { useEffect, useState, useCallback } from "react";
import { getSummary } from "../services/api";
import SummaryCards from "../components/dashboard/summaryCard";
import NigeriaMap from "../components/dashboard/nigeriaMap";
import ElectricityAccessChart from "../components/dashboard/electricityAccessChart";
import EnergyPerformance from "../components/dashboard/energyPerformance";
import StateRanking from "../components/dashboard/stateRanking";
import RegionalComparison from "../components/dashboard/regionalComparison";
import ErrorState from "../error/errorState";
import DashboardLoading from "../loading/dashboardLoading";

function Dashboard() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getSummary();

            if (!response.success) {
                throw new Error("The energy data service returned an unsuccessful response.");
            }

            setSummary(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    if (loading) {
        return <DashboardLoading />;
    }

    if (error) {
        return (
            <ErrorState
                title="Energy Intelligence Unavailable"
                message="We couldn't retrieve the latest national energy indicators. The data service may be temporarily unavailable."
                onRetry={fetchDashboard}
            />
        );
    }

    return (
        <div className="max-w-7xl m-auto space-y-6 px-3">

            <section className="relative shadow-2xl overflow-hidden rounded-2xl bg-gradient-to-r from-slate-950 via-slate-800 to-emerald-900 px-8 py-10 text-white">
                <div className="relative z-10 max-w-2xl">
                    <p className="mb-3 text-xs tracking-[0.2em] text-emerald-400">
                        Nigeria Energy Intelligence Platform
                    </p>

                    <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                        Nigeria Energy Intelligence Dashboard
                    </h1>

                    <p className="mt-4 text-sm leading-6 text-slate-300 md:text-base">
                        Explore electricity access, grid reliability,
                        clean cooking and energy projects across Nigeria.
                    </p>
                </div>

                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-emerald-500/10" />
                <div className="pointer-events-none absolute -bottom-36 right-40 h-72 w-72 rounded-full border-[35px] border-emerald-400/10" />
            </section>

            <section>
                <div className="mb-5">
                    <h2 className="text-lg font-bold text-[#D6A84B]">
                        National Energy Snapshot
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Key indicators across the 36 states and FCT.
                    </p>
                </div>

                <SummaryCards summary={summary} loading={loading} />
            </section>

            <section>
                <NigeriaMap />
            </section>

            <section>
                <ElectricityAccessChart />
            </section>

            <section className="mt-6">
                <EnergyPerformance />
            </section>

            <section className="mt-6">
                <StateRanking />
            </section>

            <section className="mt-6">
                <RegionalComparison />
            </section>

            <p className="text-xs text-slate-500">
                Demo data — not official statistics.
            </p>
        </div>
    );
}

export default Dashboard;