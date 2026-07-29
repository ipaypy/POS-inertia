import HistoryRow from "./HistoryRow";

// Dummy data — bentuknya sengaja disamain sama hasil Eloquent:
// Transaksi::with('orders.product')->latest()->get()
const DUMMY_HISTORY = [
    {
        id: 1024,
        customer: "Table 31",
        total_price: 27.97,
        paid: 30.0,
        change: 2.03,
        created_at: "2026-07-23T06:29:32.000000Z",
        orders: [
            {
                id: 1,
                qty: 2,
                subtotal: 21.98,
                product: {
                    id: 2,
                    name: "Double Burger",
                    price: 10.99,
                    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=200&q=80",
                },
            },
            {
                id: 2,
                qty: 1,
                subtotal: 5.99,
                product: {
                    id: 5,
                    name: "Spicy Burger",
                    price: 5.99,
                    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=200&q=80",
                },
            },
        ],
    },
    {
        id: 1023,
        customer: "Walk-in",
        total_price: 12.98,
        paid: 15.0,
        change: 2.02,
        created_at: "2026-07-22T14:02:10.000000Z",
        orders: [
            {
                id: 3,
                qty: 2,
                subtotal: 12.98,
                product: {
                    id: 3,
                    name: "Cheese Burger",
                    price: 6.49,
                    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=200&q=80",
                },
            },
        ],
    },
];

export default function HistoryTable({ histories }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-neutral-900">
            <table className="w-full border-collapse text-left">
                <thead>
                    <tr className="border-b border-white/5 text-xs uppercase tracking-wide text-neutral-500">
                        <th className="py-3 pl-4 pr-3 font-medium">Trx</th>
                        <th className="px-3 py-3 font-medium">Customer</th>
                        <th className="px-3 py-3 font-medium">Items</th>
                        <th className="px-3 py-3 font-medium">Total</th>
                        <th className="px-3 py-3 font-medium">Paid</th>
                        <th className="px-3 py-3 font-medium">Change</th>
                        <th className="py-3 pl-3 pr-4 font-medium">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {histories.map((transaksi) => (
                        <HistoryRow key={transaksi.id} transaksi={transaksi} />
                    ))}
                </tbody>
            </table>

            {histories.length === 0 && (
                <div className="flex h-32 items-center justify-center text-sm text-neutral-500">
                    No transaction history yet.
                </div>
            )}
        </div>
    );
}
