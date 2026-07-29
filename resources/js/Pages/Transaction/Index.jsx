import { Head } from "@inertiajs/react";
import Sidebar from "@/Components/POS/Sidebar";
import HistoryTable from "@/Components/History/HistoryTable";

export default function TransactionIndex({ histories }) {
    return (
        <>
            <Head title="history transaksi" />
            <div className="flex h-screen bg-neutral-950">
                <Sidebar active="history" />

                <main className="flex-1 overflow-y-auto px-8 py-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            History
                        </h1>
                        <p className="mt-1 text-sm text-neutral-500">
                            Riwayat transaksi, klik baris untuk lihat produk
                            yang dibeli
                        </p>
                    </div>

                    <div className="mt-6">
                        <HistoryTable histories={histories} />
                    </div>
                </main>
            </div>
        </>
    );
}
