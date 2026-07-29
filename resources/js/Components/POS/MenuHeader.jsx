import { Search } from "lucide-react";

export default function MenuHeader({
    restaurantName,
    username,
    date,
    search,
    onSearchChange,
}) {
    return (
        <div className="flex items-center justify-between gap-6">
            <div>
                <h1 className="text-2xl font-bold text-white">
                    welcome back!! {username}
                </h1>
                <p className="mt-1 text-sm text-neutral-500">{date}</p>
            </div>

            <label className="flex w-full max-w-sm items-center gap-2 rounded-xl border border-white/5 bg-neutral-900 px-4 py-3 text-neutral-500 focus-within:border-red-500/40">
                <Search size={18} />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder="Search menu here...."
                    className="w-full bg-transparent text-sm text-neutral-200 placeholder:text-neutral-500 border-none outline-none focus:outline-none focus:ring-0"
                />
            </label>
        </div>
    );
}
