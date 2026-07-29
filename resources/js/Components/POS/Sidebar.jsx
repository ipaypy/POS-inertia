import { Link, usePage } from "@inertiajs/react";
import { LogOut, LogIn } from "lucide-react";
import {
    Home,
    LayoutGrid,
    History,
    Sparkles,
    Settings,
    Utensils,
} from "lucide-react";

const NAV_ITEMS = [
    { key: "home", label: "Home", icon: Home, path: "/" },
    { key: "menu", label: "Menu", icon: LayoutGrid, path: "/menu" },
    { key: "history", label: "History", icon: History, path: "/history" },
];

export default function Sidebar() {
    const { url } = usePage();
    const { auth } = usePage().props;
    const isGuest = !auth?.user;

    console.log("sidebar auth: ", auth);

    return (
        <aside className="flex h-full w-24 shrink-0 flex-col items-center gap-8 border-r border-white/5 bg-neutral-950 py-6">
            {/* Brand */}
            <Link href="/" className="flex flex-col items-center gap-1.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 text-white shadow-lg shadow-red-500/30">
                    <Utensils size={18} strokeWidth={2.5} />
                </span>
                <span className="text-[10px] font-semibold tracking-tight text-white">
                    POSFood
                </span>
            </Link>

            {/* Nav */}
            <nav className="flex w-full flex-1 flex-col items-center gap-3 px-3">
                {NAV_ITEMS.map(({ key, label, icon: Icon, path }) => {
                    const isActive = url === path || url.startsWith(path + "/");

                    return (
                        <Link
                            key={key}
                            href={path}
                            className={`flex w-full flex-col items-center gap-1.5 rounded-2xl py-3 transition-colors ${
                                isActive
                                    ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                                    : "text-neutral-500 hover:bg-white/5 hover:text-neutral-300"
                            }`}
                        >
                            <Icon size={20} strokeWidth={2} />
                            <span className="text-[11px] font-medium">
                                {label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
            {/* Pilihan 1: Kondisional if-else (Rekomendasi) */}
            {isGuest ? (
                /* Tampilkan ini jika belum login (Guest) */
                <Link
                    href="/login"
                    className="flex w-full flex-col items-center gap-1.5 rounded-2xl py-3 text-neutral-500 transition-colors hover:bg-white/5 hover:text-neutral-300"
                >
                    <LogIn size={20} strokeWidth={2} />
                    <span className="text-[11px] font-medium">Login</span>
                </Link>
            ) : (
                /* Tampilkan ini jika sudah login (Authenticated) */
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="flex w-full flex-col items-center gap-1.5 rounded-2xl py-3 text-neutral-500 transition-colors hover:bg-white/5 hover:text-neutral-300"
                >
                    <LogOut size={20} strokeWidth={2} />
                    <span className="text-[11px] font-medium">Logout</span>
                </Link>
            )}
        </aside>
    );
}
