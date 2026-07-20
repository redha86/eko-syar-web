import { Button } from "@/components/ui";
import {
  Download,
  Upload,
  RefreshCw,
  Users,
} from "lucide-react";

interface Props {
  total: number;
  onImport?: () => void;
  onExport?: (format: 'xlsx' | 'csv' | 'pdf') => void;
  onRefresh?: () => void;
}

export function StudentToolbar({ total, onImport, onExport, onRefresh }: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">

      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-100 p-3">
          <Users
            size={22}
            className="text-[#7d1c27]"
          />
        </div>

        <div>
          <p className="text-sm text-slate-500">
            Total Mahasiswa
          </p>

          <h2 className="text-2xl font-bold">
            {total} Mahasiswa
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">

        <Button variant="outline" onClick={onImport}>
          <Upload size={18} />
          <span className="ml-2">
            Import
          </span>
        </Button>

        <Button variant="outline" onClick={() => onExport?.('xlsx')}>
          <Download size={18} />
          <span className="ml-2">
            Export
          </span>
        </Button>

        <Button variant="outline" onClick={onRefresh}>
          <RefreshCw size={18} />
          <span className="ml-2">
            Refresh
          </span>
        </Button>

      </div>
    </div>
  );
}