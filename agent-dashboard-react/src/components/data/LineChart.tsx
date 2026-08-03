import './LineChart.css';

export interface LineChartPoint {
  /** X-axis label. Only every `labelEvery`-th one is drawn. */
  label: string;
  value: number;
}

export interface LineChartGeometry {
  /** SVG viewBox width. The chart scales to its container from here. */
  viewWidth: number;
  height: number;
  /** Gridline extent. */
  plotLeft: number;
  plotRight: number;
  /** Y of the highest tick. */
  plotTop: number;
  /**
   * Y of the zero rule. Drawn tighter than the linear scale would put it —
   * the baseline hugs the series instead of leaving a 40-unit gap.
   */
  axisY: number;
  /** Vertical pixels per unit of value. */
  pxPerUnit: number;
  /** X of the first datapoint, and the spacing between points. */
  firstX: number;
  xStep: number;
}

/** Matches the handoff prototype exactly. */
export const defaultLineChartGeometry: LineChartGeometry = {
  viewWidth: 844,
  height: 200,
  plotLeft: 44,
  plotRight: 836,
  plotTop: 16,
  axisY: 170,
  pxPerUnit: 1.05,
  firstX: 60,
  xStep: 56,
};

export interface LineChartProps {
  data: LineChartPoint[];
  /** Y-axis ticks, highest first. A `0` tick is pinned to the zero rule. */
  ticks?: number[];
  /** Draw every Nth x-axis label. */
  labelEvery?: number;
  /** Emphasise the most recent datapoint with a dot. */
  markLastPoint?: boolean;
  geometry?: Partial<LineChartGeometry>;
  /** Description for screen readers; the SVG itself is decorative without it. */
  ariaLabel?: string;
}

/**
 * Monochrome line chart. The design system forbids categorical colour in
 * charts, so this renders a single near-black series and nothing else.
 */
export function LineChart({
  data,
  ticks = [160, 120, 80, 40, 0],
  labelEvery = 3,
  markLastPoint = true,
  geometry,
  ariaLabel,
}: LineChartProps) {
  const g = { ...defaultLineChartGeometry, ...geometry };
  const topTick = ticks[0] ?? 0;

  const yFor = (value: number) => (value === 0 ? g.axisY : g.plotTop + (topTick - value) * g.pxPerUnit);
  const xFor = (index: number) => g.firstX + index * g.xStep;

  const polyline = data.map((point, index) => `${xFor(index)},${round(yFor(point.value))}`).join(' ');
  const last = data.length - 1;

  return (
    <svg
      className="am-line-chart"
      viewBox={`0 0 ${g.viewWidth} ${g.height}`}
      width="100%"
      height={g.height}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel}
    >
      <g className="am-line-chart__grid">
        {ticks.map((tick) => (
          <line key={tick} x1={g.plotLeft} y1={yFor(tick)} x2={g.plotRight} y2={yFor(tick)} />
        ))}
      </g>

      <g className="am-line-chart__axis-label" textAnchor="end">
        {ticks.map((tick) => (
          <text key={tick} x={g.plotLeft - 10} y={yFor(tick) + 4}>
            {tick}
          </text>
        ))}
      </g>

      <polyline className="am-line-chart__series" points={polyline} />

      {markLastPoint && data.length > 0 && (
        <circle className="am-line-chart__marker" cx={xFor(last)} cy={round(yFor(data[last].value))} r={3} />
      )}

      <g className="am-line-chart__axis-label" textAnchor="middle">
        {data.map((point, index) =>
          index % labelEvery === 0 && index !== last ? (
            <text key={point.label} x={xFor(index)} y={g.height - 10}>
              {point.label}
            </text>
          ) : null,
        )}
      </g>
    </svg>
  );
}

const round = (value: number) => Math.round(value * 100) / 100;
