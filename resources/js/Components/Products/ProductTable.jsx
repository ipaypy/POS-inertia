import { router } from "@inertiajs/react";
import ProductTableRow from "./ProductTableRow";

export default function ProductTable({ products, onEdit }) {
    const handleEditClick = (product) => {
        if (onEdit) {
            onEdit(product);
        }
    };

    const handleDelete = (id) => {
        if (confirm("Yakin ingin menghapus produk ini?")) {
            router.delete(route("products.destroy", id));
        }
    };
    const productList = Array.isArray(products)
        ? products
        : products?.data || [];

    return (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-neutral-900">
            <table className="w-full border-collapse text-left">
                <thead>
                    <tr className="border-b border-white/5 text-xs uppercase tracking-wide text-neutral-500">
                        <th className="py-3 pl-4 pr-3 font-medium">Product</th>
                        <th className="px-3 py-3 font-medium">Category</th>
                        <th className="px-3 py-3 font-medium">Price</th>
                        <th className="px-3 py-3 font-medium">Stock</th>
                        <th className="px-3 py-3 font-medium">Status</th>
                        <th className="py-3 pl-3 pr-4 font-medium text-right">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {productList.map((product) => (
                        <ProductTableRow
                            key={product.id}
                            product={product}
                            editRow={handleEditClick}
                            onDelete={handleDelete}
                        />
                    ))}
                </tbody>
            </table>

            {productList.length === 0 && (
                <div className="flex h-32 items-center justify-center text-sm text-neutral-500">
                    No products yet.
                </div>
            )}
        </div>
    );
}
