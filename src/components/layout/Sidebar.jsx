import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Star, Settings, X } from "lucide-react";

function Sidebar({ isOpen, onClose }) {
    const navItems = [
        {
            title: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            title: "Contacts",
            path: "/contacts",
            icon: Users,
        },
        {
            title: "Favorites",
            path: "/favorites",
            icon: Star,
        },
    ];

    const linkClass = ({ isActive }) =>
        `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            isActive
                ? "bg-[#8065EA] text-white shadow-lg shadow-[#8065EA]/20"
                : "text-[#77718A] hover:bg-[#F1EDFF] hover:text-[#8065EA]"
        }`;

    return (
        <aside
            className={`
                fixed inset-y-0 left-0 z-50 flex w-[270px]
                flex-col border-r border-[#EDEAF4] bg-white
                px-5 py-7 transition-transform duration-300
                lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
            `}
        >
            {/* Logo */}
            <div className="mb-12 flex items-center justify-between px-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-[#29243C]">
                    Contactly<span className="text-[#8065EA]">.</span>
                </h1>

                <button
                    onClick={onClose}
                    className="rounded-xl p-2 text-[#77718A] hover:bg-[#F5F2FC] lg:hidden"
                    aria-label="Close menu"
                >
                    <X size={21} />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1">
                <p className="mb-4 px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#AAA4BA]">
                    Main Menu
                </p>

                <ul className="space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    onClick={onClose}
                                    className={linkClass}
                                >
                                    <Icon size={19} strokeWidth={2} />
                                    <span>{item.title}</span>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Sidebar Bottom */}
            <div className="rounded-2xl bg-[#F5F1FF] p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9CBFF] text-[#8065EA]">
                    <Star size={20} />
                </div>

                <p className="text-sm font-bold text-[#29243C]">
                    Keep in touch!
                </p>

                <p className="mt-1 text-xs leading-5 text-[#77718A]">
                    Organize your contacts and build better connections.
                </p>
            </div>

            {/* Settings */}
            <div className="mt-5 border-t border-[#EDEAF4] pt-5">
                <NavLink to="/settings" onClick={onClose} className={linkClass}>
                    <Settings size={19} strokeWidth={2} />
                    <span>Settings</span>
                </NavLink>
            </div>
        </aside>
    );
}

export default Sidebar;
