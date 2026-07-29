import { ImagePlus, Pencil } from "lucide-react"; // Import ikon tambahan untuk hover
import { useForm } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { useToast } from "@/Hooks/useToast";

export default function ProductForm({ product = null, onCancel = null }) {
    const toast = useToast();
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: product?.name || "",
        category: product?.category || "",
        price: product?.price || "",
        stock: product?.stock || "",
        image: null,
    });

    const getImageUrl = (image) => {
        if (!image) return null;
        if (
            typeof image === "string" &&
            (image.startsWith("http://") || image.startsWith("https://"))
        ) {
            return image;
        }
        return `/storage/${image}`;
    };

    // State untuk preview gambar
    const [preview, setPreview] = useState(getImageUrl(product?.image));

    const isEdit = !!product;

    useEffect(() => {
        setData({
            name: product?.name || "",
            category: product?.category || "",
            price: product?.price || "",
            stock: product?.stock || "",
            image: null,
            _method: product ? "PUT" : "POST",
        });
        setPreview(getImageUrl(product?.image));
    }, [product]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setData("image", file);

        if (file) {
            const reader = new FileReader();
            // Saat file selesai dibaca, set ke state preview
            reader.onload = (e) => setPreview(e.target.result);
            reader.readAsDataURL(file);
        } else {
            // Jika tidak ada file yang dipilih (batal), kembalikan ke gambar produk awal (jika edit) atau null
            setPreview(getImageUrl(product?.image));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEdit) {
            put(route("products.update", product.id), {
                forceFormData: true,
                onSuccess: () => {
                    if (onCancel) onCancel(); // Reset ke mode Add setelah berhasil update
                    toast.success();
                },
            });
        } else {
            post(route("products.store"), {
                forceFormData: true,
                onSuccess: () => {
                    reset();
                    setPreview(null);
                    toast.success("Produk berhasil ditambahkan");
                },
            });
        }
    };

    const handleCancel = () => {
        reset();
        setPreview(getImageUrl(product?.image));
        if (onCancel) onCancel();
        toast.error("Produk gagal diupdate");
    };

    return (
        <aside className="flex h-full w-full max-w-sm shrink-0 flex-col rounded-2xl border border-white/5 bg-neutral-900 p-5">
            <div>
                <h2 className="text-xl font-bold text-white">
                    {isEdit ? "Edit Product" : "Add Product"}
                </h2>
                <p className="mt-0.5 text-xs text-neutral-500">
                    {isEdit
                        ? "Update product details"
                        : "Fill in the product details"}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1"
            >
                {/* Image upload */}
                <div>
                    <label className="mb-1.5 block text-xs font-medium text-neutral-400">
                        Product Image
                    </label>

                    {/* Container Utama untuk Input Gambar */}
                    <div className="relative aspect-video w-full rounded-xl border border-white/10 bg-neutral-800/50 overflow-hidden group">
                        {/* 1. Kondisi: JIKA ADA PREVIEW */}
                        {preview ? (
                            <>
                                {/* Tampilkan Gambar Preview */}
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-50"
                                />

                                {/* Overlay Saat Hover (tombol ubah) */}
                                <label
                                    htmlFor="image"
                                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 cursor-pointer bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 text-white"
                                >
                                    <Pencil size={24} />
                                    <span className="text-xs font-medium">
                                        Ubah Gambar
                                    </span>
                                </label>
                            </>
                        ) : (
                            /* 2. Kondisi: JIKA TIDAK ADA PREVIEW (Tampilan Awal) */
                            <label
                                htmlFor="image"
                                className="flex flex-col items-center justify-center gap-2 h-full cursor-pointer text-neutral-500 hover:text-neutral-300"
                            >
                                <ImagePlus size={22} />
                                <span className="text-xs">
                                    Click to upload image
                                </span>
                            </label>
                        )}

                        {/* Input File (Selalu Tersembunyi tapi Aktif via Label) */}
                        <input
                            id="image"
                            name="image"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>

                    {/* Error Message */}
                    {errors.image && (
                        <p className="mt-1.5 text-xs text-red-400">
                            {errors.image}
                        </p>
                    )}
                </div>

                {/* Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="mb-1.5 block text-xs font-medium text-neutral-400"
                    >
                        Product Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        placeholder="e.g. Double Cheese Burger"
                        className="w-full rounded-xl border border-white/10 bg-neutral-800 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-red-500/40 focus:outline-none"
                    />
                    {errors.name && (
                        <p className="mt-1 text-xs text-red-400">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Category */}
                <div>
                    <label
                        htmlFor="category"
                        className="mb-1.5 block text-xs font-medium text-neutral-400"
                    >
                        Category
                    </label>
                    <select
                        id="category"
                        name="category"
                        value={data.category}
                        onChange={(e) => setData("category", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-neutral-800 px-3.5 py-2.5 text-sm text-white focus:border-red-500/40 focus:outline-none"
                    >
                        <option value="">Select Category</option>
                        <option value="Makanan">Makanan</option>
                        <option value="Minuman">Minuman</option>
                        <option value="Lainnya">Lainnya</option>
                    </select>
                    {errors.category && (
                        <p className="mt-1 text-xs text-red-400">
                            {errors.category}
                        </p>
                    )}
                </div>

                {/* Price & Stock */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label
                            htmlFor="price"
                            className="mb-1.5 block text-xs font-medium text-neutral-400"
                        >
                            Price
                        </label>
                        <input
                            id="price"
                            name="price"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            className="w-full rounded-xl border border-white/10 bg-neutral-800 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-red-500/40 focus:outline-none"
                        />
                        {errors.price && (
                            <p className="mt-1 text-xs text-red-400">
                                {errors.price}
                            </p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="stock"
                            className="mb-1.5 block text-xs font-medium text-neutral-400"
                        >
                            Stock
                        </label>
                        <input
                            id="stock"
                            name="stock"
                            value={data.stock}
                            onChange={(e) => setData("stock", e.target.value)}
                            type="number"
                            min="0"
                            placeholder="0"
                            className="w-full rounded-xl border border-white/10 bg-neutral-800 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-red-500/40 focus:outline-none"
                        />
                        {errors.stock && (
                            <p className="mt-1 text-xs text-red-400">
                                {errors.stock}
                            </p>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex gap-3 border-t border-white/5 pt-4">
                    <button
                        type="button"
                        onClick={() => handleCancel()} // Reset form jika batal
                        className="flex-1 rounded-2xl border border-white/10 py-3 text-sm font-semibold text-neutral-300 hover:bg-white/5"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex-1 rounded-2xl bg-green-500 py-3 text-sm font-semibold text-white hover:bg-green-600 disabled:opacity-60"
                    >
                        {processing
                            ? "Saving..."
                            : isEdit
                              ? "Update Product"
                              : "Save Product"}
                    </button>
                </div>
            </form>
        </aside>
    );
}
