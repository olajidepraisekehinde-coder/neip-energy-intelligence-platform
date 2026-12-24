import { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts";

import { getStates } from "../../services/api";

const regions = {
    "North Central": [
        "Benue", "Kogi", "Kwara", "Nasarawa", "Niger", "Plateau", "FCT"
    ],
    "North East": [
        "Adamawa", "Bauchi", "Borno", "Gombe", "Taraba", "Yobe"
    ],
    "North West": [
        "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Sokoto", "Zamfara"
    ],
    "South East": [
        "Abia", "Anambra", "Ebonyi", "Enugu", "Imo"
    ],
    "South South": [
        "Akwa Ibom", "Bayelsa", "Cross River", "Delta", "Edo", "Rivers"
    ],
    "South West": [
        "Ekiti", "Lagos", "Ogun", "Ondo", "Osun", "Oyo"
    ],
};

const regionColors = [
    "#047857",
    "#0D9488",
    "#2563EB",
    "#7C3AED",
    "#D97706",
    "#DB2777",
];

function RegionalComparison() {
    const [regionalData, setRegionalData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRegionalData = async () => {
            try {
                const response = await getStates();
                const states = response.data;

                const calculatedRegions = Object.entries(regions).map(
                    ([regionName, regionStates], index) => {
                        const matchedStates = states.filter((state) =>
                            regionStates.includes(state.stateName)
                        );

                        const accessValues = matchedStates
                            .map((state) =>
                                Number(
                                    state.indicators?.[0]?.electricityAccessPct
                                )
                            )
                            .filter(Number.isFinite);

                        const averageAccess = accessValues.length
                            ? accessValues.reduce((sum, value) => sum + value, 0) /
                              accessValues.length
                            : 0;

                        return {
                            region: regionName,
                            electricityAccess: Number(averageAccess.toFixed(1)),
                            color: regionColors[index],
                            statesCount: matchedStates.length,
                        };
                    }
                );

                setRegionalData(calculatedRegions);
            } catch (error) {
                setError("Unable to load regional energy comparison.");
            } finally {
                setLoading(false);
            }
        };

        fetchRegionalData();
    }, []);

    if (loading) {
        return <p className="text-sm text-slate-500">Loading regional comparison...</p>;
    }

    if (error) {
        return <p className="text-sm text-red-600">{error}</p>;
    }

    return (
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                    Regional Energy Comparison
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Average electricity access across Nigeria's six geopolitical zones.
                </p>
            </div>

            <div className="h-[350px] w-full sm:h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={regionalData}
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />

                        <XAxis
                            dataKey="region"
                            tick={{ fontSize: 11 }}
                            interval={0}
                            angle={-15}
                            textAnchor="end"
                            height={55}
                        />

                        <YAxis
                            domain={[0, 100]}
                            unit="%"
                            tick={{ fontSize: 12 }}
                        />

                        <Tooltip
                            formatter={(value) => [`${value}%`, "Electricity Access"]}
                        />

                        <Bar
                            dataKey="electricityAccess"
                            name="Electricity Access"
                            radius={[6, 6, 0, 0]}
                        >
                            {regionalData.map((entry) => (
                                <Cell
                                    key={entry.region}
                                    fill={entry.color}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <p className="mt-3 text-xs text-slate-400">
                Regional averages are calculated from available state-level demo data.
            </p>
        </section>
    );
}

export default RegionalComparison;