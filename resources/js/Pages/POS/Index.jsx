import { useMemo, useState } from "react";
import { Head, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import { useToast } from "@/Hooks/useToast";

import Sidebar from "@/Components/Pos/Sidebar";
import MenuHeader from "@/Components/Pos/MenuHeader";
import CategoryTabs from "@/Components/Pos/CategoryTabs";
import MenuGrid from "@/Components/Pos/MenuGrid";
import OrderPanel from "@/Components/Pos/OrderPanel";

const CATEGORIES = [
    { key: "Makanan", label: "Makanan", icon: "🍔" },
    { key: "Minuman", label: "Minuman", icon: "🥤" },
    { key: "Lainnya", label: "Lainnya", icon: "" },
];

export default function PosIndex({
    restaurantName = "Ipay Restaurant",
    date = "Augustus 21, 2022",
    tableLabel = "Table 31",
    products,
    initialOrderItems = [],
}) {
    const { auth } = usePage().props;

    console.log("auth data:", auth);
    const username = auth?.user?.name || "Guest";
    const toast = useToast();
    const [activeCategory, setActiveCategory] = useState("Makanan");
    const [search, setSearch] = useState("");
    const [orderItems, setOrderItems] = useState(initialOrderItems);
    const [customer, setCustomer] = useState("");
    const [paid, setPaid] = useState("");

    const filteredMenu = useMemo(() => {
        return products.filter((item) => {
            const matchesCategory = item.category === activeCategory;
            const matchesSearch = item.name
                .toLowerCase()
                .includes(search.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [products, activeCategory, search]);

    const handleSelectItem = (item) => {
        setOrderItems((prev) => {
            return [...prev, { ...item, qty: 1, note: "" }];
        });
    };

    const handlePlusQty = (id) => {
        setOrderItems((prev) => {
            return prev.map((line) => {
                if (line.id === id) {
                    return { ...line, qty: line.qty + 1 };
                }
                return line;
            });
        });
    };

    const handleMinusQty = (id) => {
        setOrderItems((prev) => {
            return prev.map((line) => {
                if (line.id === id && line.qty > 1) {
                    return { ...line, qty: line.qty - 1 };
                }
                return line;
            });
        });
    };

    const handleRemoveItem = (id) => {
        setOrderItems((prev) => prev.filter((line) => line.id !== id));
    };

    const handlePrintBills = () => {
        if (orderItems.length === 0) {
            toast.error("Order tidak boleh kosong");
            return;
        }

        const payload = {
            customer: customer || "-",
            paid: Number(paid) || 0,
            items: orderItems.map((item) => ({
                product_id: item.id,
                qty: item.qty,
            })),
        };

        router.post("/transaksi", payload, {
            onSuccess: () => {
                setOrderItems([]);
                setCustomer("");
                setPaid("");
                toast.success("Transaksi berhasil");
            },
            onError: (error) => {
                console.log(error);
                toast.error("Transaksi gagal");
            },
        });
    };

    return (
        <>
            <Head title="POS - Pakecho Restaurant" />

            <div className="flex h-screen bg-neutral-950">
                <Sidebar active="home" />

                <main className="flex-1 overflow-y-auto px-8 py-6">
                    <MenuHeader
                        restaurantName={restaurantName}
                        date={date}
                        search={search}
                        onSearchChange={setSearch}
                        username={username}
                    />

                    <div className="mt-6">
                        <CategoryTabs
                            categories={CATEGORIES}
                            active={activeCategory}
                            onChange={setActiveCategory}
                        />
                    </div>

                    <div className="mt-6">
                        <MenuGrid
                            items={filteredMenu}
                            onSelectItem={handleSelectItem}
                        />
                    </div>
                </main>

                <div className="w-[380px] shrink-0 p-6">
                    <OrderPanel
                        tableLabel={tableLabel}
                        orderItems={orderItems}
                        onPrintBills={handlePrintBills}
                        onAddOn={() => console.log("Add-on clicked")}
                        onRemoveItem={handleRemoveItem}
                        onPlusQty={handlePlusQty}
                        onMinusQty={handleMinusQty}
                        customer={customer}
                        onCustomerChange={setCustomer}
                        paid={paid}
                        onPaidChange={setPaid}
                    />
                </div>
            </div>
        </>
    );
}
