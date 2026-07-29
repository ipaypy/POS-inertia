import { Wallet } from "lucide-react";

export default function TransaksiForm({
    customer,
    onCustomerChange,
    paid,
    onPaidChange,
    total = 0,
}) {
    const numericPaid = parseFloat(paid) || 0;
    const diff = numericPaid - total;
    const isSufficient = numericPaid >= total;
    const change = isSufficient ? diff : 0;
    const remaining =
        !isSufficient && numericPaid > 0 ? total - numericPaid : 0;

    // Quick cash options for cashier convenience
    const quickNominals = [
        { label: "Uang Pas", value: total },
        { label: "10 rb", value: 10000 },
        { label: "20 rb", value: 20000 },
        { label: "50 rb", value: 50000 },
        { label: "100 rb", value: 100000 },
    ];

    const handleNominalClick = (val) => {
        onPaidChange?.(val.toString());
    };

    return (
        <div className="space-y-3 border-t border-white/5 py-3">
            {/* Field Customer */}
            <div>
                <label
                    htmlFor="customer"
                    className="mb-1 block text-xs font-medium text-neutral-400"
                >
                    Nama Pelanggan / Meja
                </label>
                <input
                    id="customer"
                    type="text"
                    value={customer || ""}
                    onChange={(e) => onCustomerChange?.(e.target.value)}
                    placeholder="e.g. Meja 12 / Walk-in"
                    className="w-full rounded-xl border border-white/10 bg-neutral-800 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-red-500/40 focus:outline-none"
                />
            </div>

            {/* Field Jumlah Bayar (Amount Paid) */}
            <div>
                <div className="flex items-center justify-between mb-1">
                    <label
                        htmlFor="paid"
                        className="block text-xs font-medium text-neutral-400"
                    >
                        Jumlah Bayar (Paid)
                    </label>
                    {total > 0 && (
                        <span className="text-[11px] text-neutral-500">
                            Total: Rp {total.toLocaleString("id-ID")}
                        </span>
                    )}
                </div>

                <div className="flex items-center rounded-xl border border-white/10 bg-neutral-800 px-3 focus-within:border-red-500/40">
                    <span className="text-sm font-semibold text-neutral-400">
                        Rp
                    </span>
                    <input
                        id="paid"
                        type="number"
                        min="0"
                        value={paid}
                        onChange={(e) => onPaidChange?.(e.target.value)}
                        placeholder="0"
                        className="w-full bg-transparent px-2.5 py-2 text-sm font-semibold text-white placeholder:text-neutral-500 border-none outline-none focus:outline-none focus:ring-0"
                    />
                    {paid && (
                        <button
                            type="button"
                            onClick={() => onPaidChange?.("")}
                            className="text-xs text-neutral-500 hover:text-neutral-300"
                        >
                            Reset
                        </button>
                    )}
                </div>

                {/* Quick Cash Nominal Buttons */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                    {quickNominals.map((item, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => handleNominalClick(item.value)}
                            className="rounded-lg border border-neutral-700/60 bg-neutral-800/80 px-2 py-1 text-[11px] font-medium text-neutral-300 transition-colors hover:border-red-500/40 hover:bg-neutral-700 hover:text-white active:scale-95"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Real-time Calculation Display (Kembalian / Kurang) */}
            <div className="rounded-xl bg-neutral-950/60 border border-neutral-800 p-2.5 flex items-center justify-between text-sm">
                <span className="text-xs text-neutral-400 flex items-center gap-1.5">
                    <Wallet size={14} className="text-neutral-500" />
                    Kembalian
                </span>

                {remaining > 0 ? (
                    <div className="text-right">
                        <span className="text-xs font-semibold text-amber-400">
                            Kurang Rp {remaining.toLocaleString("id-ID")}
                        </span>
                    </div>
                ) : (
                    <span
                        className={`font-bold text-base ${
                            change > 0 ? "text-emerald-400" : "text-neutral-300"
                        }`}
                    >
                        Rp {change.toLocaleString("id-ID")}
                    </span>
                )}
            </div>
        </div>
    );
}
