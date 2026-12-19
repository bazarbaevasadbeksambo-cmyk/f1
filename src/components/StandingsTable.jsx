import { ArrowDown, ArrowUp, ArrowUpDown, Award, Search } from 'lucide-react';

const PODIUM_STYLES = {
  1: {
    row: 'bg-[#FFD700]/10 hover:bg-[#FFD700]/15',
    badge: 'border-black bg-[#FFD700] text-black shadow-[2px_2px_0px_0px_#000000]',
    label: '1',
  },
  2: {
    row: 'bg-[#C0C0C0]/10 hover:bg-[#C0C0C0]/15',
    badge: 'border-black bg-[#E5E7EB] text-black shadow-[2px_2px_0px_0px_#000000]',
    label: '2',
  },
  3: {
    row: 'bg-[#CD7F32]/12 hover:bg-[#CD7F32]/18',
    badge: 'border-black bg-[#D97736] text-white shadow-[2px_2px_0px_0px_#000000]',
    label: '3',
  },
};

function formatStat(value, padZero) {
  return padZero ? String(value).padStart(2, '0') : String(value);
}

export default function StandingsTable({
  drivers,
  seasonYear,
  sortConfig,
  onSort,
  searchQuery,
  onSearchChange,
}) {
  const is2027 = seasonYear === 2027;

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-[#E10600]" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-[#E10600]" />
    );
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по пилоту или команде..."
            className="w-full border-2 border-white/20 bg-[#1E1E2B] py-2.5 pr-4 pl-10 text-sm text-white placeholder-white/40 shadow-[4px_4px_0px_0px_#000000] transition-colors focus:border-[#E10600] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-white/60">
          <span className="border-2 border-white/20 bg-[#1E1E2B] px-2.5 py-1 font-display uppercase tracking-wider text-white/80 tabular-nums">
            Пилотов: {drivers.length}
          </span>
          {sortConfig.key !== 'points' && (
            <button
              type="button"
              onClick={() => onSort('points')}
              className="border-2 border-white/20 bg-[#1E1E2B] px-2.5 py-1 font-display uppercase tracking-wider text-white hover:border-[#E10600] cursor-pointer"
            >
              Сортировать по очкам
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto border-2 border-white/20 bg-[#1E1E2B] shadow-[6px_6px_0px_0px_#000000]">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-white/20 bg-black/40 font-display text-xs tracking-widest uppercase text-white/70">
              <th className="w-20 px-4 py-3.5 text-center">POS</th>
              <th className="px-4 py-3.5">DRIVER</th>
              <th className="w-28 px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => onSort('wins')}
                  className="inline-flex items-center gap-1.5 uppercase tracking-widest hover:text-white cursor-pointer"
                >
                  WINS {renderSortIcon('wins')}
                </button>
              </th>
              <th className="w-32 px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => onSort('podiums')}
                  className="inline-flex items-center gap-1.5 uppercase tracking-widest hover:text-white cursor-pointer"
                >
                  PODIUMS {renderSortIcon('podiums')}
                </button>
              </th>
              <th className="w-28 px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => onSort('points')}
                  className="inline-flex items-center gap-1.5 uppercase tracking-widest hover:text-white cursor-pointer"
                >
                  PTS {renderSortIcon('points')}
                </button>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/10">
            {drivers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-sm text-white/50">
                  Ничего не найдено по запросу «{searchQuery}»
                </td>
              </tr>
            ) : (
              drivers.map((driver) => {
                const podium = PODIUM_STYLES[driver.position];
                const isTopThree = Boolean(podium);
                const rowClass = podium ? podium.row : 'hover:bg-white/5';

                return (
                  <tr
                    key={driver.id}
                    className={`transition-colors ${rowClass}`}
                  >
                    <td className="px-4 py-3 text-center">
                      {isTopThree ? (
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center border-2 font-display text-sm font-bold tabular-nums ${podium.badge}`}
                        >
                          {podium.label}
                        </span>
                      ) : (
                        <span className="font-display text-base font-bold text-white/70 tabular-nums">
                          {driver.position}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-9 w-1.5 shrink-0 border border-black/40"
                          style={{ backgroundColor: driver.team_color }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-base font-bold tracking-wide text-white truncate">
                              {driver.driver_name}
                            </span>
                            {driver.position === 1 && driver.points > 0 && (
                              <Award className="h-4 w-4 shrink-0 text-[#FFD700]" />
                            )}
                          </div>
                          <span className="text-xs font-medium tracking-wide text-white/55">
                            {driver.team}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-right font-display text-base font-semibold text-white/85 tabular-nums">
                      {formatStat(driver.wins, is2027)}
                    </td>

                    <td className="px-4 py-3 text-right font-display text-base font-semibold text-white/85 tabular-nums">
                      {formatStat(driver.podiums, is2027)}
                    </td>

                    <td className="px-4 py-3 text-right">
                      <span
                        className={`inline-block min-w-[3.25rem] border-2 px-2 py-0.5 font-display text-base font-bold tabular-nums ${
                          driver.position === 1 && driver.points > 0
                            ? 'border-black bg-[#E10600] text-white'
                            : 'border-white/15 bg-black/30 text-white'
                        }`}
                      >
                        {formatStat(driver.points, is2027)}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
