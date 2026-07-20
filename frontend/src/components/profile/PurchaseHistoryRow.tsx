interface Props {
  date: string;
  packageName: string;
  amount: number;
  status: string;
}

export function PurchaseHistoryRow({
  date,
  packageName,
  amount,
  status,
}: Props) {
  return (
    <tr className="border-b">
      <td className="py-4">
        {date}
      </td>

      <td>
        {packageName}
      </td>

      <td>
        Rp {amount.toLocaleString("id-ID")}
      </td>

      <td>
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          {status}
        </span>
      </td>
    </tr>
  );
}