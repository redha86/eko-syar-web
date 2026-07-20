import type { StudentPackage } from "@/api/package.api";

interface Props {
  item: StudentPackage;
}

export function CheckoutSummary({ item }: Props) {
  const price = Number(item.price);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
  Paket Dipilih
</div>
      <h2 className="text-xl font-bold">
        Ringkasan Pesanan
      </h2>

      <div className="mt-6 space-y-4">
        <div className="flex justify-between">
          <span>Paket</span>
          <span className="font-semibold">
            {item.name}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Durasi</span>
          <span>{item.durationDays} hari</span>
        </div>

        <div className="flex justify-between">
          <span>Harga</span>
          <span>
            Rp {price.toLocaleString("id-ID")}
          </span>
        </div>

        <hr />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>

          <span>
            Rp {price.toLocaleString("id-ID")}
          </span>
        </div>
      </div>
    </div>
  );
}