import { AlertCircle } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="my-6 flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
      <AlertCircle size={20} className="shrink-0" />
      <div className="text-sm font-medium">{message}</div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="ml-auto text-xs font-bold underline hover:text-red-950 transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
}
