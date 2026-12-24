import { useState } from "react";
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle } from "lucide-react";
import UploadHistory from "./uploadHistory";
import DashboardLoading from "../../loading/dashboardLoading";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function DataManagement() {
    const [file, setFile] = useState(null);
    const [metadata, setMetadata] = useState({
        dataSource: "",
        collectionDate: "",
        methodology: "",
        geographicLevel: "State",
        confidenceLevel: "High",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    const handleMetadataChange = (e) => {
        const { name, value } = e.target;

        setMetadata((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select an Excel file.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const formData = new FormData();

            formData.append("file", file);

            Object.entries(metadata).forEach(([key, value]) => {
                formData.append(key, value);
            });

            const response = await fetch(`${API_BASE_URL}/datasets/upload`, {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Dataset upload failed.");
            }

            setResult(data);
            setFile(null);

            e.target.reset();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    if (loading) {
        return <DashboardLoading />;
    }
    return (
        <div className="max-w-7xl m-auto space-y-6 px-3">
            <div>
                <h2 className="text-2xl font-bold text-[#F5F8F6]">
                    Data Management
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Upload and manage energy indicator datasets.
                </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-lg bg-emerald-50 p-3 text-emerald-700">
                        <Upload size={22} />
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900">
                            Upload Energy Dataset
                        </h3>

                        <p className="text-sm text-slate-500">
                            Supported formats: XLSX and XLS. Maximum size: 5MB.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleUpload} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Excel Dataset
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/30">
                            <FileSpreadsheet size={32} className="mb-3 text-emerald-600" />

                            <span className="text-sm font-semibold text-slate-700">
                                {file ? file.name : "Choose an Excel file"}
                            </span>

                            <span className="mt-1 text-xs text-slate-400">
                                Click to browse your files
                            </span>

                            <input
                                type="file"
                                accept=".xlsx,.xls"
                                className="hidden"
                                onChange={(e) => {
                                    setFile(e.target.files[0] || null);
                                    setError("");
                                    setResult(null);
                                }}
                            />
                        </label>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Data Source
                            </label>

                            <input
                                type="text"
                                name="dataSource"
                                value={metadata.dataSource}
                                onChange={handleMetadataChange}
                                placeholder="Enter data source"
                                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Collection Date
                            </label>

                            <input
                                type="date"
                                name="collectionDate"
                                value={metadata.collectionDate}
                                onChange={handleMetadataChange}
                                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Geographic Level
                            </label>

                            <select
                                name="geographicLevel"
                                value={metadata.geographicLevel}
                                onChange={handleMetadataChange}
                                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                            >
                                <option value="State">State</option>
                                <option value="National">National</option>
                                <option value="Local Government">Local Government</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Confidence Level
                            </label>

                            <select
                                name="confidenceLevel"
                                value={metadata.confidenceLevel}
                                onChange={handleMetadataChange}
                                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                            >
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Methodology
                        </label>

                        <textarea
                            name="methodology"
                            value={metadata.methodology}
                            onChange={handleMetadataChange}
                            rows={3}
                            placeholder="Describe how the dataset was collected..."
                            className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                        />
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-600">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    {result && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                            <div className="mb-4 flex items-center gap-2 text-emerald-700">
                                <CheckCircle2 size={20} />

                                <h4 className="font-bold">
                                    Dataset import completed
                                </h4>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {[
                                    ["Total Rows", result.data?.totalRows],
                                    ["Successful", result.data?.successfulRows],
                                    ["Failed", result.data?.failedRows],
                                    ["Upload ID", result.data?.uploadId],
                                ].map(([label, value]) => (
                                    <div key={label}>
                                        <p className="text-xs text-slate-500">
                                            {label}
                                        </p>

                                        <p className="mt-1 text-xl font-bold text-slate-900">
                                            {value ?? "N/A"}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        <Upload size={18} />

                        {loading ? "Uploading dataset..." : "Upload Dataset"}
                    </button>
                </form>
            </div>

            <section>
                <UploadHistory />
            </section>
            
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs font-medium text-amber-800">
                    Demo data — not official statistics.
                </p>
            </div>
        </div>
    );
}