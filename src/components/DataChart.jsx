import { useMemo, useEffect, useRef } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { BarChart2 } from 'lucide-react';
import gsap from 'gsap';

export default function DataChart({ data }) {
  const chartCardRef = useRef(null);

  const histogramData = useMemo(() => {
    if (!data || data.length === 0) return [];
    const sorted = [...data].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];

    if (min === max) {
      return [{ range: `${min}`, frekuensi: sorted.length }];
    }

    const n = sorted.length;
    const k = Math.max(3, Math.min(10, Math.round(1 + 3.322 * Math.log10(n))));
    const binWidth = (max - min) / k;

    const bins = Array.from({ length: k }, (_, i) => {
      const start = min + i * binWidth;
      const end = i === k - 1 ? max : min + (i + 1) * binWidth;
      return {
        start,
        end,
        range: `${start.toFixed(1)} - ${end.toFixed(1)}`,
        frekuensi: 0,
      };
    });

    for (const val of sorted) {
      let idx = Math.floor((val - min) / binWidth);
      if (idx >= k) idx = k - 1;
      bins[idx].frekuensi += 1;
    }

    return bins;
  }, [data]);

  useEffect(() => {
    if (!chartCardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        chartCardRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      );
    }, chartCardRef);
    return () => ctx.revert();
  }, [histogramData]);

  return (
    <section
      ref={chartCardRef}
      className="p-6 bg-[#0B1224] border border-slate-800/90 rounded-2xl shadow-xl shadow-black/30"
    >
      <div className="flex items-center gap-2.5 mb-1">
        <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
          <BarChart2 className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">
            Visualisasi Histogram Distribusi Frekuensi
          </h2>
          <p className="text-xs text-slate-400">
            Pengelompokan kelas interval otomatis berdasarkan {data?.length || 0} data numerik.
          </p>
        </div>
      </div>

      <div className="w-full h-72 mt-5">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={histogramData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="electricBarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity={0.75} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="range"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
              label={{
                value: 'Interval Kelas Nilai',
                position: 'insideBottom',
                offset: -12,
                fill: '#64748b',
                fontSize: 12,
              }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
              label={{
                value: 'Frekuensi',
                angle: -90,
                position: 'insideLeft',
                fill: '#64748b',
                fontSize: 12,
              }}
            />
            <Tooltip
              cursor={{ fill: '#1e293b', opacity: 0.45 }}
              contentStyle={{
                backgroundColor: '#060b19',
                borderColor: '#2563eb',
                borderRadius: '0.75rem',
                color: '#f8fafc',
                fontSize: '12px',
              }}
            />
            <Bar
              dataKey="frekuensi"
              name="Jumlah Data (Frekuensi)"
              fill="url(#electricBarGradient)"
              radius={[6, 6, 0, 0]}
              animationDuration={650}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}