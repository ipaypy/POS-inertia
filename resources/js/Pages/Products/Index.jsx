import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";

export default function Index({ products }) {
    const [search, setSearch] = useState("");

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this product?")) {
            router.delete(`/products/${id}`);
        }
    };

    return (
        <>
            <Head title="Products" />
            <div className="p-6">
                <div className="flex justify-between mb-4">
                    <h1 className="text-2xl font-bold">Products</h1>
                    <Link
                        href="/products/create"
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        Add Product
                    </Link>
                </div>

                {/* Search (opsional) */}
                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 rounded mb-4 w-full"
                />

                {/* Table */}
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Price</th>
                            <th className="border p-2">Stock</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.data.map((product) => (
                            <tr key={product.id}>
                                <td className="border p-2">{product.name}</td>
                                <td className="border p-2">
                                    Rp {product.price}
                                </td>
                                <td className="border p-2">{product.stock}</td>
                                <td className="border p-2">
                                    <Link
                                        href={`/products/${product.id}/edit`}
                                        className="text-blue-500 mr-2"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="text-red-500"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-wrap mt-4">
                    {products.links &&
                        products.links.map((link, key) =>
                            link.url === null ? (
                                <div
                                    key={key}
                                    className="mr-1 mb-1 px-4 py-3 text-sm leading-4 text-gray-400 border rounded"
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ) : (
                                <Link
                                    key={key}
                                    className={`mr-1 mb-1 px-4 py-3 text-sm leading-4 border rounded hover:bg-white focus:border-indigo-500 focus:text-indigo-500 ${link.active ? "bg-blue-500 text-white" : ""}`}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ),
                        )}
                </div>
            </div>
        </>
    );
}
