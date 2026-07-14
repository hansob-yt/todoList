import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({
  message = "Loading...",
}: LoadingStateProps) {
  return (
    <div className="flex h-64 flex-col items-center justify-center gap-3 text-gray-500">
      <Loader2 className="animate-spin text-gray-900" size={32} />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}
