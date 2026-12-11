type Props = {
  studiedHours: number;
  goalHours: number;
};

export default function DailyProgress({ studiedHours, goalHours }: Props) {
  const percent =
    goalHours > 0
      ? Math.min(100, Math.round((studiedHours / goalHours) * 100))
      : 0;
  const remaining = Math.max(0, goalHours - studiedHours);

  return (
    <section aria-labelledby="daily-progress-title" className="px-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-sapphire-100 pt-6">
        <h2
          id="daily-progress-title"
          className="text-xs font-medium uppercase tracking-widest text-sapphire-600"
        >
          Today
        </h2>
        <p className="text-sm text-ink">
          {remaining > 0
            ? `${remaining.toFixed(1)} hours to reach your goal`
            : "Daily goal reached"}
        </p>
      </div>

      <div className="mt-6 flex items-end gap-6">
        <p className="font-display text-7xl font-bold leading-none text-sapphire-950">
          {studiedHours.toFixed(1)}
        </p>
        <p className="pb-2 text-lg text-sapphire-600">of {goalHours} hours</p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-8 h-2 w-full overflow-hidden rounded-full bg-sapphire-100"
      >
        <div
          className="h-full rounded-full bg-sapphire-900 transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-right text-xs text-sapphire-600">{percent}%</p>
    </section>
  );
}
