import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, FolderKanban } from "lucide-react";
import { getProjects } from "../../services/api";
import DashboardLoading from "../../loading/dashboardLoading";
import ErrorState from "../../error/errorState";

export default function EnergyProjects() {
    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProjects = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getProjects();

            if (!response.success) {
                throw new Error("The energy projects service returned an unsuccessful response.");
            }

            setProjects(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    const filteredProjects = useMemo(() => {
        const query = search.toLowerCase();

        return projects.filter((project) =>
            [
                project.projectName,
                project.projectType,
                project.status,
                project.state?.stateName,
            ]
                .filter(Boolean)
                .some((value) => value.toLowerCase().includes(query))
        );
    }, [projects, search]);

    if (loading) {
        return <DashboardLoading />;
    }

    if (error) {
        return (
            <ErrorState
                title="Energy Projects Unavailable"
                message="We couldn't retrieve the energy project records across Nigerian states. The project data service may be temporarily unavailable."
                onRetry={fetchProjects}
            />
        );
    }

    return (
        <div className="max-w-7xl m-auto space-y-6 px-3">
            <div>
                <h2 className="text-2xl font-bold text-[#F5F8F6]">
                    Energy Projects
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Explore energy projects across Nigerian states.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-center">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500 font-bold">Total Projects</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                        {projects.length}
                    </h3>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500 font-bold">Project Types</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                        {new Set(projects.map((project) => project.projectType)).size}
                    </h3>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500 font-bold">States Covered</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                        {new Set(projects.map((project) => project.state?.stateName).filter(Boolean)).size}
                    </h3>
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by project, type, status or state..."
                        className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
                    />
                </div>

                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                                <th className="px-4 py-3">Project</th>
                                <th className="px-4 py-3">State</th>
                                <th className="px-4 py-3">Type</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Capacity (kW)</th>
                                <th className="px-4 py-3">Beneficiaries</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProjects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"  >
                                    <td className="px-4 py-4 font-medium text-slate-800">
                                        <div className="flex items-center gap-2">
                                            <FolderKanban size={17} className="text-emerald-600" />
                                            {project.projectName || "Unnamed project"}
                                        </div>
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        {project.state?.stateName || "N/A"}
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        {project.projectType || "N/A"}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                                            {project.status || "Unknown"}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        {project.capacityKw ?? "N/A"}
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        {project.beneficiaries?.toLocaleString() ?? "N/A"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredProjects.length === 0 && (
                        <p className="py-10 text-center text-sm text-slate-500">
                            No matching projects found.
                        </p>
                    )}
                </div>

                <p className="mt-4 text-xs text-slate-500">
                    Showing {filteredProjects.length} of {projects.length} projects.
                </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs font-medium text-amber-800">
                    Demo data — not official statistics.
                </p>
            </div>
        </div>
    );
}