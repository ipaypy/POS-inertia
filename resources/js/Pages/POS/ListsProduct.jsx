import { Head, usePage } from "@inertiajs/react";
import Sidebar from "@/Components/Pos/Sidebar";
import ProductTable from "@/Components/Products/ProductTable";
import ProductForm from "@/Components/Products/ProductForm";
import { useState } from "react";

export default function ProductsIndex({ products }) {
    const [editingProduct, setEditingProduct] = useState(null);

    const handleEdit = (product) => {
        setEditingProduct(product);
    };

    const handleCancelEdit = () => {
        setEditingProduct(null);
    };
    return (
        <>
            <Head title="Products" />

            <div className="flex h-screen bg-neutral-950">
                <Sidebar active="menu" />

                <main className="flex-1 overflow-y-auto px-8 py-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Products
                        </h1>
                        <p className="mt-1 text-sm text-neutral-500">
                            Manage your menu products
                        </p>
                    </div>

                    <div className="mt-6">
                        <ProductTable products={products} onEdit={handleEdit} />
                    </div>
                </main>

                <div className="w-[380px] shrink-0 p-6">
                    <ProductForm
                        product={editingProduct}
                        onCancel={handleCancelEdit}
                    />
                </div>
            </div>
        </>
    );
}
