import { XCircle, X } from "lucide-react";

const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-50 w-full max-w-md animate-[fadeIn_.3s_ease-in-out]">
      <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-white p-4 shadow-2xl">
        {/* Error Icon */}
        <div className="mt-0.5">
          <XCircle className="h-6 w-6 text-red-500" />
        </div>

        {/* Message */}
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-red-600">
            Something went wrong
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            {message}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default ErrorAlert;