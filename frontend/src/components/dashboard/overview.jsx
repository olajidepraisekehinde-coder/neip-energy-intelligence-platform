import { useEffect, useState, useCallback } from "react";
import { getSummary } from "../../services/api";
import SummaryCards from "../dashboard/summaryCard";
import EnergyPerformance from "../dashboard/energyPerformance";
import RegionalComparison from "../dashboard/regionalComparison";
import StateRanking from "../dashboard/stateRanking";
import DashboardLoading from "../../loading/dashboardLoading";
import ErrorState from "../../error/errorState";

export default function Overview() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchSummary = useCallback(async () => {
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
        fetchSummary();
    }, [fetchSummary]);

    if (loading) {
        return <DashboardLoading />;
    }

    if (error) {
        return (
            <ErrorState
                title="Overview Temporarily Unavailable"
                message="We couldn't retrieve the national energy indicators. The data service may be temporarily unavailable."
                onRetry={fetchSummary}
            />
        );
    }

    return (
        <div className="max-w-7xl m-auto space-y-6 px-3">
            <div>
                <h2 className="text-2xl font-bold text-[#F5F8F6]">
                    Dashboard Overview
                </h2>
                <p className="mt-1 text-sm text-white/50">
                    Key electricity and energy indicators across Nigeria.
                </p>
            </div>

            <SummaryCards summary={summary} />

            <EnergyPerformance />

            <RegionalComparison />

            <StateRanking />

            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                <p className="text-xs font-medium text-amber-800">
                    Demo data — not official statistics.
                </p>
            </div>
        </div>
    );
}