import { useState } from 'react';

interface AssetSeries {
  id: string;
  label: string;
  metricName: string;
  currentValue: string;
  threshold: string;
  leadTime: string;
  points: number[];
  thresholdY: number;
  highlightIndex: number;
  recommendation: string;
}

const ASSETS: AssetSeries[] = [
  {
    id: 'cnc',
    label: 'Spindle CNC-04',
    metricName: 'RMS Vibration',
    currentValue: '4.8 mm/s',
    threshold: '5.5 mm/s',
    leadTime: '11 days remaining',
    points: [2.1, 2.2, 2.3, 2.2, 2.5, 2.7, 3.0, 3.3, 3.7, 4.1, 4.4, 4.8, 5.4, 6.1],
    thresholdY: 28,
    highlightIndex: 11,
    recommendation: 'Schedule bearing replacement during Sunday planned maintenance window.',
  },
  {
    id: 'press',
    label: 'Press B2',
    metricName: 'Hydraulic Drift',
    currentValue: '214 bar',
    threshold: '230 bar',
    leadTime: '18 days remaining',
    points: [185, 186, 184, 188, 190, 193, 195, 198, 202, 205, 209, 214, 221, 229],
    thresholdY: 26,
    highlightIndex: 11,
    recommendation: 'Inspect proportional relief valve seal on next shift changeover.',
  },
  {
    id: 'comp',
    label: 'Compressor A1',
    metricName: 'Discharge Temp',
    currentValue: '88.4 °C',
    threshold: '95.0 °C',
    leadTime: '14 days remaining',
    points: [74, 75, 74.5, 76, 77, 78.5, 80, 81.5, 83, 85, 86.8, 88.4, 91.2, 94.6],
    thresholdY: 24,
    highlightIndex: 11,
    recommendation: 'Clean intercooler fins to reduce thermal load by an estimated 6.2 °C.',
  },
];

function buildSvgPath(points: number[], width: number, height: number, padX: number, padY: number) {
  const min = Math.min(...points) * 0.92;
  const max = Math.max(...points) * 1.08;
  const span = max - min || 1;

  return points.map((val, i) => {
    const x = padX + (i / (points.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (val - min) / span) * (height - padY * 2);
    return { x, y, val };
  });
}

export function AiTelemetryVisual() {
  const [selectedId, setSelectedId] = useState<string>('cnc');
  const asset = ASSETS.find((a) => a.id === selectedId) ?? ASSETS[0];

  const width = 480;
  const height = 180;
  const coords = buildSvgPath(asset.points, width, height, 16, 18);

  const observed = coords.slice(0, asset.highlightIndex + 1);
  const forecast = coords.slice(asset.highlightIndex);

  const observedPath = observed
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const forecastPath = forecast
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const currentPt = coords[asset.highlightIndex];

  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-primary text-white overflow-hidden">
      <div className="px-5 py-3 bg-light-primary-container border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[12px] text-light-on-primary-container">
          Predictive_Maintenance_Model
        </span>
        <span className="font-mono text-[12px] text-[#9EB8FF] tabular-nums">
          {asset.leadTime}
        </span>
      </div>

      <div className="p-5 flex flex-col gap-4">
        <div
          className="inline-flex flex-wrap gap-1 p-1 rounded-md bg-[#131B2E] border border-white/10 self-start"
          role="tablist"
          aria-label="Monitored asset selector"
        >
          {ASSETS.map((item) => {
            const active = item.id === asset.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`px-3 py-1.5 rounded text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  active
                    ? 'bg-[#316BFF] text-white'
                    : 'text-light-on-primary-container/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-md bg-[#0E1626] border border-white/10 p-3">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-44 block"
            role="img"
            aria-label={`${asset.label} ${asset.metricName} trend and forecast`}
          >
            {/* Subtle horizontal grid */}
            {[36, 76, 116, 152].map((y) => (
              <line
                key={y}
                x1="12"
                y1={y}
                x2={width - 12}
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            ))}

            {/* Failure threshold line */}
            <line
              x1="12"
              y1={asset.thresholdY}
              x2={width - 12}
              y2={asset.thresholdY}
              stroke="#E58555"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text
              x={width - 16}
              y={asset.thresholdY - 6}
              textAnchor="end"
              fill="#E58555"
              fontSize="10"
              fontFamily="Spline Sans Mono, monospace"
            >
              Limit {asset.threshold}
            </text>

            {/* Observed curve */}
            <path
              d={observedPath}
              fill="none"
              stroke="#316BFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Forecast curve */}
            <path
              d={forecastPath}
              fill="none"
              stroke="#9EB8FF"
              strokeWidth="2.2"
              strokeDasharray="5 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Current observation point */}
            <circle
              cx={currentPt.x}
              cy={currentPt.y}
              r="5"
              fill="#316BFF"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-3.5">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium text-light-on-primary-container/75">
              {asset.metricName}
            </span>
            <span className="font-mono text-[14px] font-medium text-white tabular-nums">
              {asset.currentValue}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium text-light-on-primary-container/75">
              Alert Limit
            </span>
            <span className="font-mono text-[14px] font-medium text-white tabular-nums">
              {asset.threshold}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium text-light-on-primary-container/75">
              Forecast Window
            </span>
            <span className="font-mono text-[14px] font-medium text-[#9EB8FF] tabular-nums">
              +72 hr horizon
            </span>
          </div>
        </div>

        <p className="text-[13px] leading-[19px] text-light-on-primary-container border-t border-white/10 pt-3">
          {asset.recommendation}
        </p>
      </div>
    </div>
  );
}
