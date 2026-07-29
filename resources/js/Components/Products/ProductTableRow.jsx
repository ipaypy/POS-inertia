export default function ProductTableRow({ product, editRow, onDelete }) {
    const getImageUrl = (image) => {
        if (!image) return "/noimage.jpg";
        if (image.startsWith("http://") || image.startsWith("https://")) return image;
        return `/storage/${image}`;
    };

    return (
        <tr className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
            <td className="py-3 pl-4 pr-3">
                <div className="flex items-center gap-3">
                    <img
                        src={getImageUrl(product.image)}
                        alt={product.name}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                            {product.name}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-3 py-3 text-sm text-neutral-400">
                {product.category}
            </td>
            <td className="px-3 py-3 text-sm font-semibold text-white">
                Rp {product.price.toLocaleString("id-ID")}
            </td>
            <td className="px-3 py-3 text-sm text-neutral-400">
                {product.stock}
            </td>
            <td className="px-3 py-3">
                <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                        product.status === "available"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-neutral-700/50 text-neutral-400"
                    }`}
                >
                    {product.status === "available"
                        ? "Available"
                        : "Unavailable"}
                </span>
            </td>
            <td className="py-3 pl-3 pr-4 text-right">
                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => editRow && editRow(product)}
                        className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-neutral-300 hover:bg-white/5"
                    >
                        Edit
                    </button>
                    <button
                        type="button"
                        onClick={() => onDelete && onDelete(product.id)}
                        className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10"
                    >
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    );
}
