import { Plus, Minus, Trash2 } from "lucide-react";

export default function OrderItem({ item, onRemove, onPlusQty, onMinusQty }) {
    const getImageUrl = (image) => {
        if (!image) return "/noimage.jpg";
        if (image.startsWith("http://") || image.startsWith("https://"))
            return image;
        return `/storage/${image}`;
    };

    const formattedPrice = (item.price * item.qty).toLocaleString("id-ID");
    const unitPrice = item.price.toLocaleString("id-ID");

    return (
        <div className="group relative flex items-center gap-3 rounded-xl p-2.5 transition-all hover:bg-neutral-800/60 border border-transparent hover:border-neutral-800/80">
            {/* Gambar Produk */}
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-800">
                <img
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
            </div>

            {/* Detail Item & Kontrol Qty */}
            <div className="flex flex-1 flex-col gap-1.5 min-w-0">
                <div className="flex items-start justify-between gap-1">
                    <div className="min-w-0">
                        <h4 className="truncate text-sm font-semibold text-white leading-tight">
                            {item.name}
                        </h4>
                        <p className="text-xs text-neutral-400 mt-0.5">
                            Rp {unitPrice}
                        </p>
                    </div>

                    {/* Tombol Hapus */}
                    <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-neutral-500 hover:text-red-400 p-1 rounded-lg hover:bg-red-500/10 transition-colors shrink-0"
                        title="Hapus item"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>

                {item.note && (
                    <span className="truncate text-[11px] text-neutral-400 bg-neutral-800/90 px-2 py-0.5 rounded-md inline-block max-w-full">
                        📝 {item.note}
                    </span>
                )}

                <div className="flex items-center justify-between mt-1">
                    {/* Stepper Qty Button (+ / -) */}
                    <div className="flex items-center gap-1 bg-neutral-950/80 border border-neutral-800 rounded-lg p-0.5 shadow-inner">
                        <button
                            type="button"
                            onClick={() => onMinusQty(item.id)}
                            className={`flex h-7 w-7 items-center justify-center rounded-md transition-all active:scale-95 ${
                                item.qty > 1
                                    ? "bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white"
                                    : "bg-neutral-900 text-neutral-600 cursor-not-allowed"
                            }`}
                            title="Kurangi kuantitas"
                            disabled={item.qty <= 1}
                        >
                            <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>

                        <span className="w-7 text-center text-xs font-bold text-white select-none">
                            {item.qty}
                        </span>

                        <button
                            type="button"
                            onClick={() => onPlusQty(item.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-md bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all active:scale-95"
                            title="Tambah kuantitas"
                        >
                            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>
                    </div>

                    {/* Total Harga Item */}
                    <span className="text-sm font-bold text-red-500 tracking-tight">
                        Rp {formattedPrice}
                    </span>
                </div>
            </div>
        </div>
    );
}

