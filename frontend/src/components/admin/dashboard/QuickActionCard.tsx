import { useNavigate } from "react-router-dom";

interface Props {
    title: string;
    icon: React.ElementType;
    color: string;
    path: string;
}

export function QuickActionCard({
    title,
    icon: Icon,
    color,
    path,
}: Props) {
    const navigate = useNavigate();

    const bg =
        color === "blue"
            ? "bg-blue-100 text-[#7d1c27]"
            : color === "green"
            ? "bg-green-100 text-green-600"
            : color === "orange"
            ? "bg-orange-100 text-orange-600"
            : "bg-purple-100 text-purple-600";

    return (
        <button
            onClick={() => navigate(path)}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
        >
            <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${bg}`}
            >
                <Icon size={26} />
            </div>

            <h3 className="font-semibold">
                {title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
                Klik untuk membuka menu
            </p>
        </button>
    );
}