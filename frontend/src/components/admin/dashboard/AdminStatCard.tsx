interface Props {
    title: string;
    value: number;
    color: string;
    icon: React.ElementType;
}

export function AdminStatCard({
    title,
    value,
    color,
    icon: Icon,
}: Props) {
    const bgColor =
        color === "blue"
            ? "bg-blue-100 text-[#7d1c27]"
            : color === "green"
            ? "bg-green-100 text-green-600"
            : color === "orange"
            ? "bg-orange-100 text-orange-600"
            : color === "purple"
            ? "bg-purple-100 text-purple-600"
            : "bg-yellow-100 text-yellow-600";

    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="flex items-center justify-between">

                <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${bgColor}`}
                >
                    <Icon size={28} />
                </div>

            </div>

            <h3 className="mt-6 text-sm text-slate-500">
                {title}
            </h3>

            <h2 className="mt-2 text-4xl font-bold">
                {value}
            </h2>

        </div>
    );
}