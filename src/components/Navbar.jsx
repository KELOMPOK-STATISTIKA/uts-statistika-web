import { motion } from 'framer-motion';

function GithubMark({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const NAV_TABS = [
  { id: 'soal1', mobileLabel: 'Deskriptif', desktopLabel: 'Statistik Deskriptif' },
  { id: 'soal2', mobileLabel: 'Probabilitas', desktopLabel: 'Probabilitas & Bayes' },
];

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 sm:top-5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none"
      >
        <div className="pointer-events-auto w-full sm:w-auto sm:max-w-3xl mx-auto flex items-center justify-between sm:justify-center gap-1.5 sm:gap-3 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0B1224]/85 backdrop-blur-2xl border border-slate-700/60 shadow-[0_16px_40px_-10px_rgba(2,6,23,0.85)] ring-1 ring-inset ring-white/[0.05]">

          <button
            type="button"
            onClick={() => setActiveTab('soal1')}
            className="flex items-center gap-1.5 sm:gap-2.5 pl-1.5 sm:pl-2 pr-1 py-1 rounded-full group focus:outline-none shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 transition-transform duration-300 group-hover:scale-110"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M5 18v-5" />
              <path d="M10 18V8" />
              <path d="M15 18v-8" />
              <path d="M20 18V5" />
            </svg>
            <span className="text-[13px] sm:text-[15px] font-bold tracking-tight text-white">
              StatProb<span className="text-blue-500">.</span>
            </span>
          </button>

          <span className="hidden sm:block h-5 w-px bg-slate-700/70" aria-hidden="true" />

          <nav
            aria-label="Navigasi Utama"
            className="flex items-center gap-1 bg-[#060B19]/70 p-1 rounded-full border border-slate-800/80"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.45)]"
                    />
                  )}
                  <span className="relative z-10 sm:hidden">{tab.mobileLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{tab.desktopLabel}</span>
                </button>
              );
            })}
          </nav>

          <span className="hidden sm:block h-5 w-px bg-slate-700/70" aria-hidden="true" />

          <a
            href="https://github.com/KELOMPOK-STATISTIKA"
            target="_blank"
            rel="noreferrer"
            title="GitHub Organization Kelompok 4"
            aria-label="GitHub Kelompok Statistika"
            className="inline-flex items-center justify-center gap-2 w-8 h-8 md:w-auto md:h-auto md:px-3.5 md:py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white bg-slate-800/60 md:bg-transparent hover:bg-blue-600/20 border border-slate-700/60 md:border-transparent hover:border-blue-500/30 transition-all shrink-0"
          >
            <GithubMark className="w-4 h-4 text-blue-400" />
            <span className="hidden md:inline">GitHub</span>
          </a>
        </div>
      </motion.header>

      <div className="h-16 sm:h-20" aria-hidden="true" />
    </>
  );
}