import { Head, Link, useForm } from "@inertiajs/react";

export default function ProductForm({ product = null }) {
    const { data, setData, post, processing, errors, progress } = useForm({
        name: product?.name || "",
        price: product?.price || "",
        stock: product?.stock || "",
        category: product?.category || "",
        image: null,
        // Method spoofing untuk PUT saat edit
        _method: product ? "PUT" : "POST",
    });

    const isEdit = !!product;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            // Gunakan post() dengan _method: PUT agar bisa handle file upload
            post(route("products.update", product.id), {
                forceFormData: true,
            });
        } else {
            post(route("products.store"), {
                forceFormData: true,
            });
        }
    };

    return (
        <>
            <Head title={isEdit ? "Edit Product" : "Create Product"} />
            <div className="p-6 max-w-md mx-auto">
                <h1 className="text-2xl font-bold mb-4">
                    {isEdit ? "Edit Product" : "Create Product"}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            className="w-full border p-2 rounded"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">Price</label>
                        <input
                            type="number"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                            className="w-full border p-2 rounded"
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm">
                                {errors.price}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">Stock</label>
                        <input
                            type="number"
                            value={data.stock}
                            onChange={(e) => setData("stock", e.target.value)}
                            className="w-full border p-2 rounded"
                        />
                        {errors.stock && (
                            <p className="text-red-500 text-sm">
                                {errors.stock}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">Category</label>
                        <select
                            value={data.category}
                            onChange={(e) =>
                                setData("category", e.target.value)
                            }
                            className="w-full border p-2 rounded"
                        >
                            <option value="">Select Category</option>
                            <option value="Makanan">Makanan</option>
                            <option value="Minuman">Minuman</option>
                            <option value="Lainnya">Lainnya</option>
                        </select>
                        {errors.category && (
                            <p className="text-red-500 text-sm">
                                {errors.category}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">
                            Image{" "}
                            {isEdit && (
                                <span className="text-gray-400 text-sm">
                                    (kosongkan jika tidak ingin mengubah gambar)
                                </span>
                            )}
                        </label>
                        {isEdit && product?.image && (
                            <div className="mb-2">
                                <img
                                    src={
                                        product.image.startsWith("http://") ||
                                        product.image.startsWith("https://")
                                            ? product.image
                                            : `/storage/${product.image}`
                                    }
                                    alt="Current"
                                    className="w-24 h-24 object-cover rounded border"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Gambar saat ini
                                </p>
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/jpg,image/gif"
                            onChange={(e) =>
                                setData("image", e.target.files[0])
                            }
                            className="w-full border p-2 rounded"
                        />
                        {progress && (
                            <progress
                                value={progress.percentage}
                                max="100"
                                className="w-full mt-1"
                            >
                                {progress.percentage}%
                            </progress>
                        )}
                        {errors.image && (
                            <p className="text-red-500 text-sm">
                                {errors.image}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
                        >
                            {processing ? "Saving..." : "Save"}
                        </button>
                        <Link
                            href="/products"
                            className="bg-gray-500 text-white px-4 py-2 rounded"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </>
    );
}
