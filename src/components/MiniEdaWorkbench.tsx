import { useMemo, useState, type ChangeEvent } from 'react';
import { Upload, AlertTriangle, BarChart3 } from 'lucide-react';

interface BuiltInDataset {
  id: string;
  label: string;
  metricName: string;
  unit: string;
  values: number[];
  note: string;
}

const BUILTIN_DATASETS: BuiltInDataset[] = [
  {
    id: 'rover-lidar',
    label: 'ERC Rover LiDAR Latency',
    metricName: 'frame_ms',
    unit: 'ms',
    values: [14.2, 15.1, 14.8, 16.0, 15.3, 14.9, 15.7, 16.4, 15.0, 14.6, 15.8, 16.2, 15.4, 14.7, 29.8, 15.2, 15.9, 14.5],
    note: 'Jetson AGX Xavier ROS2 point-cloud frame time (1 rocky-terrain spike flagged as IQR outlier).',
  },
  {
    id: 'waii-schools',
    label: 'Beheira School Completion',
    metricName: 'completion_pct',
    unit: '%',
    values: [88, 91, 84, 94, 89, 86, 92, 87, 90, 85, 93, 88, 91, 61, 89, 90, 87, 95],
    note: 'Safety awareness module completion % across 18 sampled districts (1 low-connectivity outlier flagged).',
  },
  {
    id: 'ollama-cluster',
    label: 'LLM Cluster Throughput',
    metricName: 'tokens_per_sec',
    unit: 'tok/s',
    values: [118, 124, 121, 127, 119, 125, 122, 126, 120, 123, 128, 117, 124, 121, 82, 125, 122, 129],
    note: '3-worker Dockerized Ollama cluster throughput across concurrent prompts (1 cold-cache outlier).',
  },
];

function computeStats(rawValues: number[]) {
  const values = rawValues.filter((n) => Number.isFinite(n));
  if (values.length === 0) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const q1 = sorted[Math.floor((n - 1) * 0.25)];
  const q3 = sorted[Math.floor((n - 1) * 0.75)];
  const p95 = sorted[Math.min(n - 1, Math.floor((n - 1) * 0.95))];
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;
  const outliers = sorted.filter((v) => v < lowFence || v > highFence);
  const variance = sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0) / n;
  const stdDev = Math.sqrt(variance);

  // Build 6 histogram bins
  const min = sorted[0];
  const max = sorted[n - 1];
  const span = max - min || 1;
  const binCount = 6;
  const bins = Array.from({ length: binCount }, (_, idx) => {
    const start = min + (idx / binCount) * span;
    const end = min + ((idx + 1) / binCount) * span;
    const items = sorted.filter((v) =>
      idx === binCount - 1 ? v >= start && v <= end : v >= start && v < end
    );
    const hasOutlier = items.some((v) => v < lowFence || v > highFence);
    return {
      label: `${start.toFixed(1)}`,
      count: items.length,
      hasOutlier,
    };
  });
  const maxBin = Math.max(1, ...bins.map((b) => b.count));

  return { n, mean, median, p95, stdDev, outliers, bins, maxBin };
}

export function MiniEdaWorkbench() {
  const [selectedId, setSelectedId] = useState<string>(BUILTIN_DATASETS[0].id);
  const [customCsv, setCustomCsv] = useState<{
    name: string;
    metricName: string;
    values: number[];
  } | null>(null);

  const activeDataset = useMemo(() => {
    if (selectedId === 'custom' && customCsv) {
      return {
        label: customCsv.name,
        metricName: customCsv.metricName,
        unit: '',
        values: customCsv.values,
        note: `Parsed ${customCsv.values.length} numeric values from your uploaded CSV column "${customCsv.metricName}".`,
      };
    }
    return BUILTIN_DATASETS.find((d) => d.id === selectedId) ?? BUILTIN_DATASETS[0];
  }, [selectedId, customCsv]);

  const stats = useMemo(() => computeStats(activeDataset.values), [activeDataset.values]);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 2) return;

      const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
      const rows = lines.slice(1).map((l) => l.split(',').map((c) => c.trim().replace(/^"|"$/g, '')));

      // Pick the first column with at least 3 numeric values
      for (let col = 0; col < headers.length; col++) {
        const nums = rows
          .map((r) => Number(r[col]))
          .filter((v) => !Number.isNaN(v) && Number.isFinite(v));
        if (nums.length >= 3) {
          setCustomCsv({
            name: file.name,
            metricName: headers[col] || `col_${col + 1}`,
            values: nums.slice(0, 500),
          });
          setSelectedId('custom');
          break;
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {BUILTIN_DATASETS.map((ds) => (
            <button
              key={ds.id}
              type="button"
              onClick={() => setSelectedId(ds.id)}
              className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                selectedId === ds.id
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {ds.label}
            </button>
          ))}
          {customCsv && (
            <button
              type="button"
              onClick={() => setSelectedId('custom')}
              className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                selectedId === 'custom'
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                  : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--cyan)]'
              }`}
            >
              CSV: {customCsv.name}
            </button>
          )}
        </div>

        <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--cyan)]/50 font-mono-tech text-[10px] text-[var(--cyan)] cursor-pointer">
          <Upload className="w-3 h-3" />
          <span>Upload .CSV</span>
          <input type="file" accept=".csv,text/csv" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Stats Summary Grid */}
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-3.5 space-y-3">
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
                <BarChart3 className="w-3.5 h-3.5 text-[var(--cyan)]" />
                Column: {activeDataset.metricName} (n={stats.n})
              </span>
              <span className="text-[var(--emerald)]">CLIENT-SIDE EDA</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono-tech">
              <div className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <div className="text-[9px] text-[var(--text-muted)]">MEAN</div>
                <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                  {stats.mean.toFixed(1)}
                  {activeDataset.unit ? ` ${activeDataset.unit}` : ''}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <div className="text-[9px] text-[var(--text-muted)]">MEDIAN</div>
                <div className="text-xs font-bold text-[var(--cyan)] mt-0.5">
                  {stats.median.toFixed(1)}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <div className="text-[9px] text-[var(--text-muted)]">P95</div>
                <div className="text-xs font-bold text-[var(--accent)] mt-0.5">
                  {stats.p95.toFixed(1)}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <div className="text-[9px] text-[var(--text-muted)]">STD DEV</div>
                <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                  {stats.stdDev.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
              <AlertTriangle
                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                  stats.outliers.length > 0 ? 'text-[var(--accent)]' : 'text-[var(--emerald)]'
                }`}
              />
              <span>
                <strong className="text-[var(--text-primary)]">
                  IQR Outliers ({stats.outliers.length}):
                </strong>{' '}
                {stats.outliers.length > 0
                  ? `${stats.outliers.slice(0, 3).join(', ')} - ${activeDataset.note}`
                  : `No statistical anomalies detected. ${activeDataset.note}`}
              </span>
            </div>
          </div>

          {/* Interactive SVG Histogram */}
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-secondary)]/70 border border-[var(--border-subtle)] p-3.5 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
              <span>DISTRIBUTION HISTOGRAM (6 BINS)</span>
              <span className="text-[var(--accent)]">Orange = Outlier Bin</span>
            </div>

            <div className="grid grid-cols-6 gap-2 items-end h-28 pt-2">
              {stats.bins.map((bin, idx) => {
                const heightPct = Math.max(8, Math.round((bin.count / stats.maxBin) * 100));
                return (
                  <div key={idx} className="h-full flex flex-col items-center justify-end gap-1">
                    <span className="font-mono-tech text-[9px] text-[var(--text-secondary)]">
                      {bin.count}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        bin.hasOutlier
                          ? 'bg-[var(--accent)]'
                          : 'bg-gradient-to-t from-[var(--cyan)]/75 to-[var(--cyan)]'
                      }`}
                    />
                    <span className="font-mono-tech text-[8px] text-[var(--text-muted)] truncate max-w-full">
                      {bin.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
