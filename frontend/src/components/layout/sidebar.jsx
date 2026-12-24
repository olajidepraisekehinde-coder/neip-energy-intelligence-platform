import { LayoutDashboard, Map, Zap, Database, Activity, X, LucideMic2 } from "lucide-react";
import { LiaTimesSolid } from "react-icons/lia";
import { NavLink } from "react-router-dom";
import arms from "../../assets/nigeria.jpg"
const navigation = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Overview", icon: LayoutDashboard, path: "/overview" },
    { name: "State Intelligence", icon: Map, path: "/states" },
    { name: "Energy Projects", icon: Zap, path: "/projects" },
    { name: "Data Management", icon: Database, path: "/data" }
];

function Sidebar({ isOpen, onClose }) {
    return (
        <>
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                />
            )}

            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-70 flex-col bg-slate-950 text-white transition-transform duration-300
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0`} >

                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500">
                            <Activity size={23} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold">NEIP</h1>
                            <p className="text-xs text-slate-400">
                                Energy Intelligence
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white md:hidden" >
                        <LiaTimesSolid size={22} />
                    </button>
                </div>

                <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-7">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Workspace
                    </p>

                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${isActive
                                        ? "bg-emerald-500/15 text-emerald-400"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`} >
                                <Icon size={19} />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>
                <div className="p-5 text-center space-y-8">
                    <img
                        src={arms}
                        alt="Nigeria coat of arm"
                        className="w-32 h-32 m-auto object-cover rounded-4xl" />
                    <p className="text-xs max-w-xs pt-5">Energy for a brighter future</p>
                </div>
                <div className="my-5 mx-5 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3">
                    <p className="text-xs leading-5 text-amber-300">
                        Demo data — not official statistics.
                    </p>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;