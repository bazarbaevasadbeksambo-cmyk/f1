import { useEffect, useMemo, useState } from 'react';
import { Plus, RotateCcw, Trophy } from 'lucide-react';
import Header from './components/Header';
import StandingsTable from './components/StandingsTable';
import AddRaceModal from './components/AddRaceModal';
import ResetConfirmModal from './components/ResetConfirmModal';
import {
  INITIAL_STANDINGS_2027,
  STANDINGS_2026,
  recalculatePositions,
} from './data/f1Data';

const STORAGE_KEY_2027 = 'f1_standings_2027_v1';

function loadStandings2027() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_2027);
    if (!raw) return INITIAL_STANDINGS_2027;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === 20) {
      return recalculatePositions(parsed);
    }
  } catch {
    // Fallback to initial zeroed standings if storage is corrupted
  }
  return INITIAL_STANDINGS_2027;
}

export default function App() {
  const [activeSeason, setActiveSeason] = useState(2026);
  const [standings2027, setStandings2027] = useState(loadStandings2027);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'points', direction: 'desc' });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_2027, JSON.stringify(standings2027));
    } catch {
      // Ignore storage quota errors
    }
  }, [standings2027]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const currentData = activeSeason === 2026 ? STANDINGS_2026 : standings2027;
  const leader = currentData[0];

  const filteredAndSortedDrivers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? currentData.filter(
          (d) =>
            d.driver_name.toLowerCase().includes(q) ||
            d.team.toLowerCase().includes(q)
        )
      : currentData;

    return [...filtered].sort((a, b) => {
      const { key, direction } = sortConfig;
      const mult = direction === 'asc' ? 1 : -1;
      if (a[key] !== b[key]) return (a[key] - b[key]) * mult;
      return a.position - b.position;
    });
  }, [currentData, searchQuery, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'desc' ? 'asc' : 'desc' };
      }
      return { key, direction: 'desc' };
    });
  };

  const handleSeasonChange = (year) => {
    setActiveSeason(year);
    setSearchQuery('');
    setSortConfig({ key: 'points', direction: 'desc' });
  };

  const handleAddRaceResult = ({ driverId, pointsToAdd, winsToAdd, podiumsToAdd }) => {
    let updatedName = '';
    setStandings2027((prev) => {
      const updated = prev.map((driver) => {
        if (driver.id !== driverId) return driver;
        updatedName = driver.driver_name;
        return {
          ...driver,
          points: driver.points + pointsToAdd,
          wins: driver.wins + winsToAdd,
          podiums: driver.podiums + podiumsToAdd,
        };
      });
      return recalculatePositions(updated);
    });
    setToastMessage(`Обновлено: ${updatedName} (+${pointsToAdd} PTS)`);
  };

  const handleReset2027 = () => {
    setStandings2027(INITIAL_STANDINGS_2027);
    localStorage.removeItem(STORAGE_KEY_2027);
    setToastMessage('Сезон 2027 сброшен до 00');
  };

  return (
    <div className="min-h-screen bg-[#15151E] text-white">
      <Header activeSeason={activeSeason} onSeasonChange={handleSeasonChange} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 border-2 border-white/20 bg-[#1E1E2B] p-5 shadow-[6px_6px_0px_0px_#E10600] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#E10600]">
              <Trophy className="h-4 w-4" />
              <span>Чемпионат мира {activeSeason}</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-wide uppercase text-white sm:text-3xl">
              {activeSeason === 2026
                ? 'Итоги сезона 2026'
                : 'Текущий зачёт 2027'}
            </h2>
            <p className="mt-1 text-sm text-white/65">
              {activeSeason === 2026 && leader ? (
                <>
                  Чемпион: <strong className="text-white">{leader.driver_name}</strong> ({leader.team}) —{' '}
                  <span className="font-display font-bold text-white tabular-nums">{leader.points} PTS</span>
                </>
              ) : (
                'Добавляйте результаты этапов вручную — позиции пересчитываются автоматически и сохраняются в браузере.'
              )}
            </p>
          </div>

          {activeSeason === 2027 && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 border-2 border-black bg-[#E10600] px-4 py-2.5 font-display text-sm font-bold tracking-wider uppercase text-white shadow-[4px_4px_0px_0px_#FFFFFF] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 cursor-pointer"
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                Добавить результаты гонки
              </button>

              <button
                type="button"
                onClick={() => setIsResetModalOpen(true)}
                className="flex items-center gap-2 border-2 border-white/25 bg-[#15151E] px-4 py-2.5 font-display text-sm font-bold tracking-wider uppercase text-white/85 shadow-[3px_3px_0px_0px_#000000] transition-colors hover:border-[#E10600] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Сбросить сезон 2027
              </button>
            </div>
          )}
        </div>

        <StandingsTable
          drivers={filteredAndSortedDrivers}
          seasonYear={activeSeason}
          sortConfig={sortConfig}
          onSort={handleSort}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </main>

      {isAddModalOpen && (
        <AddRaceModal
          drivers={standings2027}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddRaceResult}
        />
      )}

      {isResetModalOpen && (
        <ResetConfirmModal
          onClose={() => setIsResetModalOpen(false)}
          onConfirm={handleReset2027}
        />
      )}

      {toastMessage && (
        <div className="fixed right-5 bottom-5 z-50 border-2 border-black bg-white px-4 py-2.5 font-display text-xs font-bold tracking-wider uppercase text-black shadow-[4px_4px_0px_0px_#E10600]">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
