export default function MenuCard({ item, onSelect }) {
    const getImageUrl = (image) => {
        if (!image) return "/noimage.jpg";
        if (image.startsWith("http://") || image.startsWith("https://"))
            return image;
        return `/storage/${image}`;
    };

    return (
        <button
            type="button"
            onClick={() => onSelect?.(item)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-neutral-900 text-left transition-colors hover:border-red-500/40"
        >
            <div className="aspect-square w-full overflow-hidden bg-neutral-800">
                <img
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
            </div>
            <div className="flex flex-col gap-1 px-3 py-3">
                <p className="truncate text-sm font-semibold text-white">
                    {item.name}
                </p>
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-red-500">
                        Rp {item.price.toLocaleString("id-ID")}
                    </span>
                    <span className="text-xs text-neutral-500">
                        {item.stock} items
                    </span>
                </div>
            </div>
        </button>
    );
}
