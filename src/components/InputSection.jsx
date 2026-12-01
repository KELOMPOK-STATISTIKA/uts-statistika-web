import { useState, useRef } from 'react';
import { Upload, Play, RotateCcw, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { parseManualInput, parseCSVContent } from '../utils/csvParser';

export default function InputSection({ onProcessData }) {
  const [rawInput, setRawInput] = useState('');
  const [fileName, setFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv') && file.type !== 'text/csv') {
      setErrorMsg('Harap unggah file dengan format .csv');
      return;
    }

    setErrorMsg('');
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      const parsed = parseCSVContent(text);
      if (parsed.length === 0) {
        setErrorMsg('File CSV tidak mengandung data numerik yang valid.');
      } else {
        setRawInput(parsed.join(', '));
      }
    };
    reader.readAsText(file);
  };

  const handleCalculate = () => {
    const numbers = parseManualInput(rawInput);
    if (numbers.length < 2) {
      setErrorMsg('Masukkan minimal 2 angka valid untuk dihitung.');
      return;
    }
    setErrorMsg('');
    onProcessData(numbers);
  };

  const handleLoadSample = async () => {
    try {
      const response = await fetch('/sample-data.csv');
      const text = await response.text();
      const parsed = parseCSVContent(text);
      setRawInput(parsed.join(', '));
      setFileName('sample-data.csv');
      setErrorMsg('');
    } catch {
      const fallback = [72, 75, 78, 80, 80, 82, 84, 85, 86, 88, 90, 92, 95, 148];
      setRawInput(fallback.join(', '));
      setFileName('Data Contoh Bawaan');
      setErrorMsg('');
    }
  };

  const handleReset = () => {
    setRawInput('');
    setFileName('');
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    onProcessData([]);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-[#0B1224] border border-slate-800/90 rounded-2xl shadow-xl shadow-black/30"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
        <div>
          <h2 className="text-base font-bold text-white">Input Data Numerik</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Masukkan angka manual (pisahkan koma/spasi) atau unggah CSV.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={handleLoadSample}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg transition-colors self-start"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          Muat Contoh CSV
        </motion.button>
      </div>

      <textarea
        rows={4}
        value={rawInput}
        onChange={(e) => setRawInput(e.target.value)}
        placeholder="Contoh: 70, 75, 80, 80, 85, 90, 145..."
        className="w-full p-3.5 bg-[#060B19] border border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-white placeholder-slate-600 font-mono transition-all"
      />

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 bg-[#0F172A] hover:bg-slate-800 text-slate-200 text-xs font-medium rounded-xl border border-slate-700/80 transition-colors">
            <Upload className="w-4 h-4 text-blue-400" />
            <span>Pilih File CSV</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          {fileName && (
            <span className="text-xs text-slate-400 truncate max-w-[160px]">
              File: <strong className="text-blue-300">{fileName}</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs sm:text-sm font-medium rounded-xl border border-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={handleCalculate}
            className="inline-flex items-center gap-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-lg shadow-blue-600/25 transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Proses / Hitung
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 flex items-center gap-2 text-xs text-rose-400 bg-rose-950/40 border border-rose-900/60 px-3 py-2 rounded-lg overflow-hidden"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}