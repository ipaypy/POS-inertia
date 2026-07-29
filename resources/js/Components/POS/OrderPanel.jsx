import { Bookmark } from "lucide-react";
import OrderItem from "./OrderItem";
import OrderSummary from "./OrderSummary";
import TransaksiForm from "./TransaksiForm";

export default function OrderPanel({
    tableLabel,
    orderItems,
    onPrintBills,
    onAddOn,
    onRemoveItem,
    onPlusQty,
    onMinusQty,
    customer,
    onCustomerChange,
    paid,
    onPaidChange,
}) {
    const subTotal = orderItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0,
    );
    const taxRate = 0.11;
    const tax = subTotal * taxRate;
    const total = subTotal + tax;

    return (
        <aside className="flex h-full w-full max-w-sm shrink-0 flex-col rounded-2xl border border-white/5 bg-neutral-900 p-5">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-white">Order</h2>
                    <p className="mt-0.5 text-xs text-neutral-500">
                        {tableLabel}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onAddOn}
                    className="flex items-center gap-1.5 rounded-xl bg-neutral-800 px-3 py-2 text-xs font-semibold text-neutral-200 hover:bg-neutral-700"
                >
                    <Bookmark size={14} />
                    Add-On
                </button>
            </div>

            <div className="mt-2 flex-1 divide-y divide-white/5 overflow-y-auto">
                {orderItems.map((item) => (
                    <OrderItem
                        key={item.id}
                        item={item}
                        onRemove={onRemoveItem}
                        onPlusQty={onPlusQty}
                        onMinusQty={onMinusQty}
                    />
                ))}
            </div>

            <TransaksiForm
                customer={customer}
                onCustomerChange={onCustomerChange}
                paid={paid}
                onPaidChange={onPaidChange}
                total={total}
                orderItems={orderItems}
            />

            <OrderSummary subTotal={subTotal} onPrintBills={onPrintBills} />
        </aside>
    );
}
