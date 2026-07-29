import { LockKeyhole, X } from "lucide-react";

export default function Modal({ open, title, message, onClose }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
            <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-2xl">
                <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                        <LockKeyhole size={20} />
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-neutral-500 hover:text-neutral-300"
                    >
                        <X size={18} />
                    </button>
                </div>

                <h2 className="mt-4 text-lg font-semibold text-white">
                    {title}
                </h2>
                <p className="mt-1.5 text-sm text-neutral-400">{message}</p>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 w-full rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
                >
                    Mengerti
                </button>
            </div>
        </div>
    );
}
