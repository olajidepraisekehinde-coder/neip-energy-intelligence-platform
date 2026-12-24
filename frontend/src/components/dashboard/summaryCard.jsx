import { MapPin, Zap, Activity, Leaf, BriefcaseBusiness } from "lucide-react";
import SkeletonLoader from "../skeleton/skeletonLoader"

export default function SummaryCards({ summary, loading = false }) {

    if (loading) {
        return <SkeletonLoader type="card" count={5} />;
    }

    if (!summary) return null;

    const cards = [
        {
            title: "Total States",
            value: summary.totalStates,
            suffix: "",
            description: "States and FCT covered",
            icon: MapPin
        },
        {
            title: "Electricity Access",
            value: Number(summary.averageElectricityAccess).toFixed(1),
            suffix: "%",
            description: "Average access rate",
            icon: Zap
        },
        {
            title: "Grid Reliability",
            value: Number(summary.averageGridReliability).toFixed(1),
            suffix: "%",
            description: "Average grid reliability",
            icon: Activity
        },
        {
            title: "Clean Cooking",
            value: Number(summary.averageCleanCooking).toFixed(1),
            suffix: "%",
            description: "Average clean cooking access",
            icon: Leaf
        },
        {
            title: "Energy Projects",
            value: summary.totalProjects,
            suffix: "",
            description: "Recorded projects",
            icon: BriefcaseBusiness
        }
    ];

    return (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.title}
                        className="rounded-bl-2xl rounded-tr-4xl  bg-slate-950 text-white p-5 shadow-2xl transition hover:-translate-y-1 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-serif font-medium text-white">
                                {card.title}
                            </p>

                            <div className="rounded-xl bg-emerald-50 p-2.5">
                                <Icon size={19} className="text-black" />
                            </div>
                        </div>

                        <div className="mt-5">
                            <h2 className="text-2xl font-extrabold italic text-white">
                                {card.value}{card.suffix}
                            </h2>

                            <p className="mt-2 text-xs text-white">
                                {card.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}

