import { useState, useMemo, useEffect, useRef } from 'react';
import { Calculator, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { calculateDescriptiveStats } from '../utils/descriptiveMath';

export default function DescriptiveResults({ data }) {
  const [isSample, setIsSample] = useState(true);
  const tableRef = useRef(null);

  const stats = useMemo(
    () => calculateDescriptiveStats(data, isSample),
    [data, isSample]
  );

  // Animasi GSAP Stagger & Counter-Up saat hasil dihitung
  useEffect(() => {
    if (!stats || !tableRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-row',
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.35,
          stagger: 0.025,
          ease: 'power2.out',
        }
      );

      gsap.utils.toArray('.stat-counter').forEach((el) => {
        const target = parseFloat(el.dataset.target);
        if (Number.isNaN(target)) return;
        const isInt = Number.isInteger(target);
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: target,
          duration: 0.65,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = isInt
              ? Math.round(proxy.val).toString()
              : proxy.val.toFixed(4).replace(/\.?0+$/, '');
          },
        });
      });
    }, tableRef);

    return () => ctx.revert();
  }, [stats]);

  if (!stats) return null;

  const formatNum = (num) => {
    if (typeof num !== 'number' || Number.isNaN(num)) return '-';
    return Number.isInteger(num) ? num.toString() : num.toFixed(4).replace(/\.?0+$/, '');
  };

  const rows = [
    { no: 1, label: 'Jumlah Data (n)', value: formatNum(stats.n), raw: stats.n },
    { no: 2, label: 'Total Nilai (Σx)', value: formatNum(stats.sum), raw: stats.sum },
    { no: 3, label: 'Mean (Rata-rata)', value: formatNum(stats.mean), raw: stats.mean },
    { no: 4, label: 'Median (Nilai Tengah)', value: formatNum(stats.median), raw: stats.median },
    { no: 5, label: 'Modus', value: stats.modeText, raw: null },
    { no: 6, label: 'Nilai Minimum', value: formatNum(stats.min), raw: stats.min },
    { no: 7, label: 'Nilai Maksimum', value: formatNum(stats.max), raw: stats.max },
    { no: 8, label: 'Range (Jangkauan)', value: formatNum(stats.range), raw: stats.range },
    {
      no: 9,
      label: `Varians (${isSample ? 'Sampel / n-1' : 'Populasi / N'})`,
      value: formatNum(stats.variance),
      raw: stats.variance,
    },
    {
      no: 10,
      label: `Standar Deviasi (${isSample ? 'Sampel / s' : 'Populasi / σ'})`,
      value: formatNum(stats.stdDev),
      raw: stats.stdDev,
    },
    { no: 11, label: 'Kuartil 1 (Q1)', value: formatNum(stats.q1), raw: stats.q1 },
    { no: 12, label: 'Kuartil 3 (Q3)', value: formatNum(stats.q3), raw: stats.q3 },
    { no: 13, label: 'Interquartile Range (IQR)', value: formatNum(stats.iqr), raw: stats.iqr },
    {
      no: 14,
      label: 'Deteksi Outlier',
      value:
        stats.outliers.length > 0
          ? `${stats.outliers.length} Outlier (${stats.outliers.join(', ')})`
          : 'Tidak ada outlier',
      raw: null,
      isOutlierRow: true,
    },
  ];

  return (
    <motion.section
      ref={tableRef}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-[#0B1224] border border-slate-800/90 rounded-2xl shadow-xl shadow-black/30"
    >
      {/* Header & Toggle Sampel/Populasi */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">
              Hasil Perhitungan Statistik Deskriptif
            </h2>
            <p className="text-xs text-slate-400">
              Ringkasan otomatis 14 ukuran statistik utama dalam satu tampilan.
            </p>
          </div>
        </div>
        <div className="inline-flex bg-[#060B19] p-1 rounded-xl border border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setIsSample(true)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              isSample
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sampel (n - 1)
          </button>
          <button
            type="button"
            onClick={() => setIsSample(false)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              !isSample
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Populasi (N)
          </button>
        </div>
      </div>

      {/* Tabel 14 Ukuran Statistik */}
      <div className="overflow-x-auto rounded-xl border border-slate-800/90">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#060B19] border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <th className="py-3 px-4 w-16">No.</th>
              <th className="py-3 px-4">Ukuran Statistik</th>
              <th className="py-3 px-4 text-right">Hasil Perhitungan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-sm">
            {rows.map((row) => (
              <tr
                key={row.no}
                className="stat-row hover:bg-blue-950/20 transition-colors"
              >
                <td className="py-3 px-4 text-slate-500 font-mono text-xs">
                  {String(row.no).padStart(2, '0')}
                </td>
                <td className="py-3 px-4 font-medium text-slate-200">
                  {row.label}
                </td>
                <td className="py-3 px-4 text-right font-mono font-semibold text-blue-400">
                  {row.isOutlierRow ? (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs ${
                        stats.outliers.length > 0
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          : 'bg-blue-500/10 text-blue-300 border border-blue-500/30'
                      }`}
                    >
                      {stats.outliers.length > 0 ? (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      {row.value}
                    </span>
                  ) : typeof row.raw === 'number' ? (
                    <span className="stat-counter" data-target={row.raw}>
                      {row.value}
                    </span>
                  ) : (
                    row.value
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Info Batas Pagar Outlier */}
      <div className="mt-4 p-3.5 bg-[#060B19] border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
        <span>
          Batas Normal (Aturan IQR):{' '}
          <strong className="text-blue-300 font-mono">
            [{formatNum(stats.lowerFence)} s/d {formatNum(stats.upperFence)}]
          </strong>
        </span>
        <span>
          Data Terurut:{' '}
          <strong className="text-slate-200 font-mono">
            {stats.sorted.slice(0, 12).join(', ')}
            {stats.sorted.length > 12 ? ', ...' : ''}
          </strong>
        </span>
      </div>
    </motion.section>
  );
}