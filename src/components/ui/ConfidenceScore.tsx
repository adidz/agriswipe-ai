interface ConfidenceScoreProps {
  score: number;
}

export function ConfidenceScore({ score }: ConfidenceScoreProps) {
  const color =
    score >= 85
      ? "text-[#2E7D32] dark:text-[#81C784]"
      : score >= 70
        ? "text-amber-600 dark:text-amber-400"
        : "text-rose-600 dark:text-rose-400";

  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className="h-full rounded-full bg-[#2E7D32] transition-all dark:bg-[#81C784]"
          style={{ width: `${score}%` }}
        />
      </div>
      <span className={`text-sm font-semibold ${color}`}>{score}%</span>
    </div>
  );
}
