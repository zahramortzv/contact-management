import { AlertCircle, X } from "lucide-react";

function ErrorAlert({ message, onClose }) {
    if (!message) return null;

    return (
        <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3"
        >
            <AlertCircle size={20} className="mt-0.5 shrink-0 text-red-500" />

            <p className="flex-1 text-sm leading-6 text-red-700">{message}</p>

            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close error message"
                    className="rounded-lg p-1 text-red-400 transition hover:bg-red-100 hover:text-red-600"
                >
                    <X size={17} />
                </button>
            )}
        </div>
    );
}

export default ErrorAlert;
