import { useEffect, useState } from "react";
import { Clock3, FileSpreadsheet, RefreshCw } from "lucide-react";
import { getUploadHistory } from "../../services/api";

export default function UploadHistory() {
    const [uploads, setUploads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchHistory = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getUploadHistory();

            if (!response.success) {
                throw new Error("Unable to retrieve upload history.");
            }

            setUploads(response.data || []);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const statusStyles = {
        success: "bg-emerald-50 text-emerald-700",
        partial: "bg-amber-50 text-amber-700",
        failed: "bg-red-50 text-red-700"
    };

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                        <Clock3 size={20} className="text-emerald-600" />
                        <h2 className="text-lg font-bold text-slate-900">
                            Dataset Upload History
                        </h2>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                        Review previously uploaded datasets and their processing status.
                    </p>
                </div>

                <button
                    onClick={fetchHistory}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                    <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            {loading ? (
                <p className="py-8 text-center text-sm text-slate-500">
                    Loading upload history...
                </p>
            ) : error ? (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>
            ) : uploads.length === 0 ? (
                <div className="py-10 text-center">
                    <FileSpreadsheet className="mx-auto mb-3 text-slate-400" size={32} />
                    <p className="font-medium text-slate-700">
                        No datasets uploaded yet.
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        Your upload records will appear here.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                                <th className="px-4 py-3">Dataset</th>
                                <th className="px-4 py-3">Upload Date</th>
                                <th className="px-4 py-3">Total Rows</th>
                                <th className="px-4 py-3">Successful</th>
                                <th className="px-4 py-3">Failed</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {uploads.map((upload) => (
                                <tr
                                    key={upload.id}
                                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                                >
                                    <td className="px-4 py-4">
                                        <p className="font-medium text-slate-800">
                                            {upload.originalFileName}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            Upload ID: {upload.id}
                                        </p>
                                    </td>

                                    <td className="px-4 py-4 text-sm text-slate-600">
                                        {new Date(upload.createdAt).toLocaleDateString("en-NG", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </td>

                                    <td className="px-4 py-4 text-sm text-slate-700">
                                        {upload.totalRows}
                                    </td>

                                    <td className="px-4 py-4 text-sm font-medium text-emerald-700">
                                        {upload.successfulRows}
                                    </td>

                                    <td className="px-4 py-4 text-sm font-medium text-red-600">
                                        {upload.failedRows}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                                statusStyles[upload.uploadStatus] ||
                                                "bg-slate-100 text-slate-600"
                                            }`}
                                        >
                                            {upload.uploadStatus}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <p className="mt-4 text-xs text-slate-400">
                Showing the latest 20 dataset uploads.
            </p>
        </section>
    );
}