export function ProgressBar({
  value,
  total,
  label,
}: {
  value: number;
  total: number;
  label?: string;
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      {label ? (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-stone-700">{label}</span>
          <span className="font-semibold text-hijau">
            {value}/{total} ({pct}%)
          </span>
        </div>
      ) : null}
      <div
        className="h-1.5 w-full overflow-hidden bg-stone-200"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full bg-hijau transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
