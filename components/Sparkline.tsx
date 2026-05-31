interface SparklineProps {
  data: number[];
}

/** Minimal inline sparkline — uses currentColor so the parent controls the stroke. */
export default function Sparkline({ data }: SparklineProps) {
  const max = Math.max(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * 52},${16 - (v / max) * 14}`)
    .join(' ');

  return (
    <svg width="52" height="16" viewBox="0 0 52 16" fill="none" aria-hidden>
      <polyline
        points={pts}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
