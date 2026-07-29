import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { usePage } from "@inertiajs/react";
import ToastContainer from "@/Components/Notification/ToastContainer";

const ToastContext = createContext(null);

const AUTO_DISMISS_MS = 4000;

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const idCounter = useRef(0);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback(
        (type, message) => {
            if (!message) return;
            const id = ++idCounter.current;
            setToasts((prev) => [...prev, { id, type, message }]);
            setTimeout(() => removeToast(id), AUTO_DISMISS_MS);
        },
        [removeToast],
    );

    const toast = {
        success: (message) => showToast("success", message),
        error: (message) => showToast("error", message),
        info: (message) => showToast("info", message),
    };

    // --- Auto-catch flash message dari backend (controller) ---
    // Laravel: return redirect()->back()->with('success', 'Transaksi berhasil');
    // Props ini otomatis ke-share ke semua halaman Inertia lewat HandleInertiaRequests middleware.
    const { flash } = usePage().props;

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [flash]);

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <ToastContainer toasts={toasts} onClose={removeToast} />
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a <ToastProvider>");
    }
    return context;
}
