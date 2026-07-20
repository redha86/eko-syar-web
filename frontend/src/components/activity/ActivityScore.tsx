interface Props {
  score: number;
}

export function ActivityScore({
  score,
}: Props) {
  return (
    <div className="mt-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-[#7d1c27]">
      Nilai : {score}
    </div>
  );
}