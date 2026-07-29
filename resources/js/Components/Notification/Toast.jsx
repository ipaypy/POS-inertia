import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const VARIANTS = {
    success: {
        icon: CheckCircle2,
        iconClass: "text-emerald-400",
        borderClass: "border-emerald-500/20",
    },
    error: {
        icon: XCircle,
        iconClass: "text-red-400",
        borderClass: "border-red-500/20",
    },
    info: {
        icon: Info,
        iconClass: "text-blue-400",
        borderClass: "border-blue-500/20",
    },
};

export default function Toast({ id, type = "info", message, onClose }) {
    const variant = VARIANTS[type] ?? VARIANTS.info;
    const Icon = variant.icon;

    return (
        <div
            className={`flex w-80 items-start gap-3 rounded-2xl border ${variant.borderClass} bg-neutral-900 p-4 shadow-lg shadow-black/40 animate-in slide-in-from-right`}
        >
            <Icon
                size={20}
                className={`mt-0.5 shrink-0 ${variant.iconClass}`}
            />
            <p className="flex-1 text-sm text-neutral-200">{message}</p>
            <button
                type="button"
                onClick={() => onClose?.(id)}
                className="shrink-0 text-neutral-500 hover:text-neutral-300"
            >
                <X size={16} />
            </button>
        </div>
    );
}
