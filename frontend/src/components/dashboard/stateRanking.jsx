import { useEffect, useState } from "react";
import { getStates } from "../../services/api";
import SectionLoader from "../../loading/sectionLoader";

function StateRanking() {
    const [states, setStates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        const fetchStates = async () => {
            try {
                setLoading(true);

                const response = await getStates();

                const rankedStates = response.data
                    .map((state) => ({
                        stateName: state.stateName,
                        electricityAccess: Number(
                            state.indicators?.[0]?.electricityAccessPct || 0
                        ),
                    }))
                    .sort(
                        (a, b) => b.electricityAccess - a.electricityAccess
                    );

                setStates(rankedStates);

            } catch (error) {
                setError("Unable to load state rankings.");
            } finally {
                setLoading(false);
            }
        };

        fetchStates();
    }, []);

    const topStates = states.slice(0, 5);

    const bottomStates = [...states]
        .reverse()
        .slice(0, 5);
    if (loading) {
        return <SectionLoader type="ranking" />;
    }

    if (error) {
        return <p className="text-sm text-red-600">{error}</p>;
    }
    return (
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

            <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="mb-5 text-lg font-bold text-slate-900">
                    Highest Electricity Access
                </h2>

                <div className="space-y-4">
                    {topStates.map((state, index) => (
                        <div key={state.stateName} className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-bold text-emerald-700">
                                {index + 1}
                            </span>

                            <div className="min-w-0 flex-1">
                                <div className="mb-1 flex justify-between gap-3">
                                    <span className="truncate text-sm font-medium text-slate-700">
                                        {state.stateName}
                                    </span>

                                    <span className="text-sm font-bold text-slate-900">
                                        {state.electricityAccess.toFixed(1)}%
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-emerald-600"
                                        style={{ width: `${state.electricityAccess}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="mb-5 text-lg font-bold text-slate-900">
                    Lowest Electricity Access
                </h2>

                <div className="space-y-4">
                    {bottomStates.map((state, index) => (
                        <div key={state.stateName} className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-sm font-bold text-amber-700">
                                {index + 1}
                            </span>

                            <div className="min-w-0 flex-1">
                                <div className="mb-1 flex justify-between gap-3">
                                    <span className="truncate text-sm font-medium text-slate-700">
                                        {state.stateName}
                                    </span>

                                    <span className="text-sm font-bold text-slate-900">
                                        {state.electricityAccess.toFixed(1)}%
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-amber-500"
                                        style={{ width: `${state.electricityAccess}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}

export default StateRanking;