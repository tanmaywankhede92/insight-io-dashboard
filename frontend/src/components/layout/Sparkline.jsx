export function Sparkline({ data = [], color = '#22d3ee', height = 40, width = '100%' }) {
  const w = typeof width === 'number' ? width : 120;
  let path = '';

  if (data.length >= 2) {
    const values = data.map((d) => (typeof d === 'number' ? d : d.value));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const stepX = w / (values.length - 1);
    const points = values.map((v, i) => {
      const x = i * stepX;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    });
    path = `M${points.join(' L')}`;
  }

  if (!path || data.length < 2) {
    return <div style={{ height }} className="w-full" />;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${typeof width === 'number' ? width : 120} ${height}`}
      preserveAspectRatio="none"
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={`spark-fill-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={0.01} />
        </linearGradient>
      </defs>
      <path d={`${path} L${typeof width === 'number' ? width : 120} ${height} L0 ${height} Z`} fill={`url(#spark-fill-${color.replace('#', '')})`} />
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
