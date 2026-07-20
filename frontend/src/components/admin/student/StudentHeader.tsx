import { Button } from "@/components/ui";
import { Plus } from "lucide-react";

interface Props {
  onAdd: () => void;
}

export function StudentHeader({
  onAdd,
}: Props) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold">
          Manajemen Mahasiswa
        </h1>

        <p className="mt-2 text-slate-500">
          Kelola seluruh mahasiswa Program Studi
          Ekonomi Syariah UISI.
        </p>
      </div>

      <Button
        onClick={onAdd}
        className="gap-2"
      >
        <Plus size={18} />
        Tambah Mahasiswa
      </Button>
    </div>
  );
}