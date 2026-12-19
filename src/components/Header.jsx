import { Flag, Trophy } from 'lucide-react';

export default function Header({ activeSeason, onSeasonChange }) {
  const tabs = [
    { year: 2026, label: 'Сезон 2026', badge: 'FINAL' },
    { year: 2027, label: 'Сезон 2027', badge: 'LIVE' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b-2 border-white/20 bg-[#15151E]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center border-2 border-black bg-[#E10600] shadow-[3px_3px_0px_0px_#FFFFFF]">
            <Flag className="h-6 w-6 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold tracking-wider uppercase text-white">
                F1 Standings
              </h1>
              <span className="border-2 border-black bg-white px-1.5 py-0.5 font-display text-[10px] font-bold tracking-widest uppercase text-black">
                WDC
              </span>
            </div>
            <p className="text-xs font-medium tracking-wide text-white/60">
              Личный зачёт чемпионата мира Формулы-1
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-2" aria-label="Выбор сезона">
          {tabs.map((tab) => {
            const isActive = activeSeason === tab.year;
            return (
              <button
                key={tab.year}
                type="button"
                onClick={() => onSeasonChange(tab.year)}
                className={`flex items-center gap-2 border-2 px-4 py-2 font-display text-sm font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  isActive
                    ? 'border-black bg-[#E10600] text-white shadow-[4px_4px_0px_0px_#FFFFFF] -translate-x-0.5 -translate-y-0.5'
                    : 'border-white/20 bg-[#1E1E2B] text-white/80 hover:border-white/50 hover:text-white shadow-[3px_3px_0px_0px_#000000]'
                }`}
              >
                <Trophy className="h-4 w-4" strokeWidth={2.25} />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-black text-white'
                      : 'bg-white/10 text-white/70'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
