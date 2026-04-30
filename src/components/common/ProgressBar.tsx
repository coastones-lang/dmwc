type ProgressBarProps = {
  value: number;
  max: number;
};

export const ProgressBar = ({ value, max }: ProgressBarProps) => {
  const percentage = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div
      className="progress"
      aria-label={`答题进度 ${value} / ${max}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <div className="progress__bar" style={{ width: `${percentage}%` }} />
    </div>
  );
};
