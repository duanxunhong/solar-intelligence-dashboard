export function ScorePill({ score }: { score: number }) {
  const tone =
    score >= 90
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
      : score >= 80
        ? "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300"
        : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300";

  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>{score}</span>;
}
