import type { LearningPackage } from "@/types/package";

export function FAQSection({
  item,
}: {
  item: LearningPackage;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        FAQ
      </h2>

      <div className="space-y-6">
        {item.faq.map((faq) => (
          <div
            key={faq.question}
            className="border-b pb-5"
          >
            <h3 className="font-semibold">
              {faq.question}
            </h3>

            <p className="mt-2 text-slate-500">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}