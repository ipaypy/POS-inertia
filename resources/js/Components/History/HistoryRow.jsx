import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function HistoryRow({ transaksi }) {
    const [expanded, setExpanded] = useState(false);
    const itemCount = transaksi.orders.length;

    // Helper function untuk format Rupiah
    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0, // Hilangkan desimal jika tidak diperlukan
        }).format(number);
    };

    return (
        <>
            <tr
                onClick={() => setExpanded((prev) => !prev)}
                className="cursor-pointer border-b border-white/5 last:border-0 hover:bg-white/[0.03]"
            >
                <td className="py-3 pl-4 pr-3">
                    <div className="flex items-center gap-2">
                        <ChevronDown
                            size={16}
                            className={`shrink-0 text-neutral-500 transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                        <span className="text-sm font-semibold text-white">
                            #{transaksi.id}
                        </span>
                    </div>
                </td>
                <td className="px-3 py-3 text-sm text-neutral-300">
                    {transaksi.customer}
                </td>
                <td className="px-3 py-3 text-sm text-neutral-400">
                    {itemCount} produk
                </td>
                <td className="px-3 py-3 text-sm font-semibold text-white">
                    {formatRupiah(transaksi.total_price)}
                </td>
                <td className="px-3 py-3 text-sm text-neutral-400">
                    {formatRupiah(transaksi.paid)}
                </td>
                <td className="px-3 py-3 text-sm text-neutral-400">
                    {formatRupiah(transaksi.change)}
                </td>
                <td className="py-3 pl-3 pr-4 text-sm text-neutral-500">
                    {new Date(transaksi.created_at).toLocaleString("id-ID")}
                </td>
            </tr>

            {expanded && (
                <tr className="border-b border-white/5 bg-neutral-950/40 last:border-0">
                    <td colSpan={7} className="px-4 py-3">
                        <div className="space-y-2">
                            {transaksi.orders.map((order) => (
                                <div
                                    key={order.id}
                                    className="flex items-center gap-3"
                                >
                                    <img
                                        src={`/storage/${order.product.image}`}
                                        alt={order.product.name}
                                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm text-neutral-200">
                                            {order.product.name}
                                        </p>
                                    </div>
                                    <span className="shrink-0 text-xs text-neutral-500">
                                        {order.qty} x{" "}
                                        {formatRupiah(order.product.price)}
                                    </span>
                                    <span className="w-28 shrink-0 text-right text-sm font-medium text-neutral-300">
                                        {formatRupiah(order.subtotal)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
}
