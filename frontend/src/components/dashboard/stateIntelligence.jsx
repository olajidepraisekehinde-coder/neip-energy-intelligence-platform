import { useEffect, useMemo, useState, useCallback } from "react";
import { Search, MapPin } from "lucide-react";
import { getStates } from "../../services/api";
import DashboardLoading from "../../loading/dashboardLoading";
import ErrorState from "../../error/errorState";

export default function StateIntelligence() {
    const [states, setStates] = useState([]);
    const [selectedState, setSelectedState] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchStates = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getStates();

            if (!response.success) {
                throw new Error("The state intelligence service returned an unsuccessful response.");
            }

            setStates(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStates();
    }, [fetchStates]);

    const filteredStates = useMemo(() => {
        return states.filter((state) =>
            state.stateName.toLowerCase().includes(search.toLowerCase())
        );
    }, [states, search]);

    const currentState = states.find(
        (state) => String(state.id) === selectedState
    );

    const indicator = currentState?.indicators?.[0];

    const metrics = [
        {
            label: "Electricity Access",
            value: indicator?.electricityAccessPct,
            suffix: "%",
        },
        {
            label: "Grid Supply Reliability",
            value: indicator?.gridReliabilityPct,
            suffix: "%",
        },
        {
            label: "Clean Cooking Access",
            value: indicator?.cleanCookingPct,
            suffix: "%",
        },
        {
            label: "Mini-grid Sites",
            value: indicator?.miniGridSites,
            suffix: "",
        },
        {
            label: "Solar Public Facility Projects",
            value: indicator?.solarPublicFacilityProjects,
            suffix: "",
        },
    ];

    if (loading) {
        return <DashboardLoading />;
    }

    if (error) {
        return (
            <ErrorState
                title="State Intelligence Unavailable"
                message="We couldn't retrieve state-level energy indicators. The data service may be temporarily unavailable."
                onRetry={fetchStates}
            />
        );
    }

    return (
        <div className="max-w-7xl m-auto space-y-6 px-3">
            <div>
                <h2 className="text-2xl font-bold text-[#F5F8F6]">
                    State Intelligence
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Explore energy indicators across Nigerian states.
                </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
                <label className="mb-2 block text-sm font-semibold text-white/50">
                    Search and select a state
                </label>

                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search for a state..."
                        className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
                    />
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                    {filteredStates.map((state) => (
                        <button
                            key={state.id}
                            onClick={() => setSelectedState(String(state.id))}
                            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                                selectedState === String(state.id)
                                    ? "bg-emerald-600 text-white"
                                    : "bg-slate-100 text-slate-700 hover:bg-emerald-50"
                            }`}
                        >
                            {state.stateName}
                        </button>
                    ))}
                </div>

                {filteredStates.length === 0 && (
                    <p className="mt-4 text-sm text-[#F5F8F6]">
                        No matching state found.
                    </p>
                )}
            </div>

            {currentState && (
                <>
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                            <MapPin size={24} />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-[#F5F8F6]">
                                {currentState.stateName}
                            </h3>

                            <p className="text-sm text-slate-500">
                                State energy indicators
                            </p>
                        </div>
                    </div>

                    {indicator ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="rounded-xl border border-slate-200 bg-white p-5">
                                    <p className="text-sm text-slate-500">
                                        {metric.label}
                                    </p>

                                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                                        {metric.value ?? "N/A"}
                                        {metric.value != null ? metric.suffix : ""}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                            No energy indicator data is available for this state.
                        </p>
                    )}
                </>
            )}

            {!currentState && (
                <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-[#F5F8F6]">
                    Select a state to view its energy indicators.
                </p>
            )}

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs font-medium text-amber-800">
                    Demo data — not official statistics.
                </p>
            </div>
        </div>
    );
}