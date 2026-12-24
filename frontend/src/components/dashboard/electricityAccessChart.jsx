import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";

import { getStates } from "../../services/api";
import SectionLoader from "../../loading/sectionLoader";

function ElectricityAccessChart() {
    const [states, setStates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStates = async () => {
            try {
                const response = await getStates();

                if (!response.success) {
                    throw new Error("Unable to load state indicators.");
                }

                const chartData = response.data.map((state) => ({
                    state: state.stateName,
                    electricityAccess: Number(
                        state.indicators?.[0]?.electricityAccessPct || 0
                    )
                }));

                chartData.sort(
                    (a, b) => b.electricityAccess - a.electricityAccess
                );

                setStates(chartData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStates();
    }, []);

    if (loading) {
        return <SectionLoader type="chart" />;
    }

    if (error) {
        return <p className="text-sm text-red-600">{error}</p>;
    }

    function getAccessColor(value) {
        if (value >= 70) return "#047857";
        if (value >= 50) return "#10b981";
        if (value >= 30) return "#a3e635";
        return "#f59e0b";
    }
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-2 py-6">
            <div className="px-4 mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                    Electricity Access by State
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Comparing electricity access across Nigerian states.
                </p>
            </div>

            <div className="overflow-x-auto h-[420px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={states}
                        margin={{ top: 10, right: 2, left: 0, bottom: 70 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />

                        <XAxis
                            dataKey="state"
                            angle={-45}
                            textAnchor="end"
                            interval={0}
                            height={90}
                            tick={{ fontSize: 10 }}
                        />

                        <YAxis
                            domain={[0, 100]}
                            tickFormatter={(value) => `${value}%`}
                        />

                        <Tooltip
                            formatter={(value) => [`${value}%`, "Electricity Access"]}
                        />

                        <Bar dataKey="electricityAccess">
                            {states.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getAccessColor(entry.electricityAccess)}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}

export default ElectricityAccessChart;