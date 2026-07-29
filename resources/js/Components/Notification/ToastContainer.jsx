import Toast from "./Toast";

export default function ToastContainer({ toasts, onClose }) {
    if (!toasts.length) return null;

    return (
        <div className="pointer-events-none fixed right-6 top-6 z-50 flex flex-col gap-3">
            {toasts.map((toast) => (
                <div key={toast.id} className="pointer-events-auto">
                    <Toast {...toast} onClose={onClose} />
                </div>
            ))}
        </div>
    );
}
