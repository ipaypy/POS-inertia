import { Printer } from "lucide-react";

export default function OrderSummary({
    subTotal,
    taxRate = 0.11,
    onPrintBills,
}) {
    const tax = subTotal * taxRate;
    const total = subTotal + tax;

    return (
        <div className="border-t border-white/5 pt-4">
            <div className="flex items-center justify-between text-sm text-neutral-400">
                <span>Sub Total</span>
                <span className="font-medium text-neutral-200">
                    Rp {subTotal.toLocaleString("id-ID")}
                </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-neutral-400">
                <span>Tax ( {Math.round(taxRate * 100)}% )</span>
                <span className="font-medium text-neutral-200">
                    Rp {tax.toLocaleString("id-ID")}
                </span>
            </div>

            <div className="my-4 border-t border-dashed border-white/10" />

            <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-white">
                    Total
                </span>
                <span className="text-base font-bold text-white">
                    Rp {total.toLocaleString("id-ID")}
                </span>
            </div>

            <button
                type="button"
                onClick={onPrintBills}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
                <Printer size={18} />
                Print bills
            </button>
        </div>
    );
}
