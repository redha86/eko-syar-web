import { LoaderCircle } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-10">
      <LoaderCircle className="h-8 w-8 animate-spin text-[#7d1c27]" />
    </div>
  );
}
