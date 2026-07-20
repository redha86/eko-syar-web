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

  const menuRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(
      event: MouseEvent
    ) {
      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target as Node
        )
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
      <button
        onClick={() =>
          setOpen((prev) => !prev)
        }
        className="rounded-lg p-2 transition hover:bg-slate-100"
      >
        <MoreVertical size={18} />
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

          {/* DETAIL */}

          <button
            onClick={() => {
              onView(student);
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-100"
          >
            <Eye size={17} />

            Detail
          </button>

          {/* EDIT */}

          <button
            onClick={() => {
              setOpen(false);
              onEdit(student);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-100"
          >
            <Pencil size={17} />

            Edit
          </button>

          {/* DELETE */}

          <button
            onClick={() => {
              setOpen(false);
              onDelete(student);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={17} />

            Hapus
          </button>

        </div>
      )}
    </div>
  );
}