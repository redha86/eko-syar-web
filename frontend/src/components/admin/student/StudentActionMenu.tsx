import { useEffect, useRef, useState } from "react";
import {
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

interface Student {
  id: string | number;
  avatar: string;
  name: string;
  nim: string;
  email: string;
  semester: number;
  package: string;
  status: string;
  progress: number;
  joined: string;
}

interface Props {
  student: Student;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export function StudentActionMenu({
  student,
  onView,
  onEdit,
  onDelete,
}: Props) {
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div
      ref={menuRef}
      className="relative"
    >
      {/* Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
      >
        <MoreVertical size={18} />
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">

          {/* Detail */}

          <button
            onClick={() => {
              onView(student);
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <Eye size={17} />
            <span>Detail</span>
          </button>

          {/* Edit */}

          <button
            onClick={() => {
              onEdit(student);
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <Pencil size={17} />
            <span>Edit</span>
          </button>

          {/* Delete */}

          <button
            onClick={() => {
              onDelete(student);
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-600 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
            <span>Hapus</span>
          </button>
        </div>
      )}
    </div>
  );
}