import { useEffect, useState } from "react";
import { getSummary } from "../../services/api";

function EnergyPerformance() {

    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                setLoading(true);

                const response = await getSummary();

                setSummary(response.data);

            } catch (error) {
                setError("Unable to load energy performance data.");
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);
    if (loading) {
        return (
            <section className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">
                    Loading energy performance...
                </p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="rounded-xl border border-red-200 bg-white p-6">
                <p className="text-sm text-red-600">{error}</p>
            </section>
        );
    }

    if (!summary) {
        return null;
    }
    return (

        <section>
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-slate-900">
                        National Energy Performance
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Average performance across the 36 states and FCT.
                    </p>
                </div>

                <div className="space-y-6">
                    {[
                        {
                            label: "Electricity Access",
                            value: Number(summary.averageElectricityAccess),
                            color: "bg-emerald-600",
                        },
                        {
                            label: "Grid Supply Reliability",
                            value: Number(summary.averageGridReliability),
                            color: "bg-blue-600",
                        },
                        {
                            label: "Clean Cooking Access",
                            value: Number(summary.averageCleanCooking),
                            color: "bg-amber-500",
                        },
                    ].map((item) => (
                        <div key={item.label}>
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <span className="text-sm font-medium text-slate-700">
                                    {item.label}
                                </span>

                                <span className="text-sm font-bold text-slate-900">
                                    {item.value.toFixed(1)}%
                                </span>
                            </div>

                            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className={`h-full rounded-full ${item.color}`}
                                    style={{ width: `${item.value}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </section>
    );
}

export default EnergyPerformance;