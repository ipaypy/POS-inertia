export default function CategoryTabs({ categories, active, onChange }) {
    return (
        <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
                const isActive = category.key === active;
                return (
                    <button
                        key={category.key}
                        type="button"
                        onClick={() => onChange?.(category.key)}
                        className={`flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition-colors ${
                            isActive
                                ? "border-red-500 bg-red-500/10 text-white"
                                : "border-white/5 bg-neutral-900 text-neutral-400 hover:border-white/10 hover:text-neutral-200"
                        }`}
                    >
                        <span className="text-base leading-none">
                            {category.icon}
                        </span>
                        {category.label}
                    </button>
                );
            })}
        </div>
    );
}
