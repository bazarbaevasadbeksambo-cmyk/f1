import { useState } from 'react';
import { Check, Plus, Trophy, X, Zap } from 'lucide-react';
import { F1_POINTS_SYSTEM } from '../data/f1Data';

export default function AddRaceModal({ drivers, onClose, onSave }) {
  const sortedDrivers = [...drivers].sort((a, b) =>
    a.driver_name.localeCompare(b.driver_name)
  );

  const [driverId, setDriverId] = useState(sortedDrivers[0]?.id ?? '');
  const [selectedPosition, setSelectedPosition] = useState(1);
  const [fastestLap, setFastestLap] = useState(false);
  const [isWin, setIsWin] = useState(true);
  const [isPodium, setIsPodium] = useState(true);

  const positionEntry =
    F1_POINTS_SYSTEM.find((item) => item.position === selectedPosition) ||
    F1_POINTS_SYSTEM[F1_POINTS_SYSTEM.length - 1];

  const totalPoints = positionEntry.points + (fastestLap ? 1 : 0);

  const handlePositionChange = (value) => {
    const pos = Number(value);
    setSelectedPosition(pos);
    const entry = F1_POINTS_SYSTEM.find((item) => item.position === pos);
    if (entry) {
      setIsWin(entry.defaultWin);
      setIsPodium(entry.defaultPodium);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      driverId: Number(driverId),
      pointsToAdd: totalPoints,
      winsToAdd: isWin ? 1 : 0,
      podiumsToAdd: isPodium ? 1 : 0,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-race-title"
    >
      <div className="w-full max-w-md border-2 border-white bg-[#1E1E2B] shadow-[8px_8px_0px_0px_#E10600]">
        <div className="flex items-center justify-between border-b-2 border-white/20 bg-black/40 px-5 py-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#E10600]" />
            <h2
              id="add-race-title"
              className="font-display text-lg font-bold tracking-wider uppercase text-white"
            >
              Добавить результат гонки
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="border-2 border-white/20 p-1 text-white/70 hover:border-white hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div>
            <label
              htmlFor="driver-select"
              className="mb-1.5 block font-display text-xs font-bold tracking-widest uppercase text-white/70"
            >
              Пилот
            </label>
            <select
              id="driver-select"
              value={driverId}
              onChange={(e) => setDriverId(e.target.value)}
              className="w-full border-2 border-white/25 bg-[#15151E] px-3 py-2.5 text-sm font-medium text-white focus:border-[#E10600] focus:outline-none"
            >
              {sortedDrivers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.driver_name} ({d.team})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="position-select"
              className="mb-1.5 block font-display text-xs font-bold tracking-widest uppercase text-white/70"
            >
              Позиция на финише (система F1)
            </label>
            <select
              id="position-select"
              value={selectedPosition}
              onChange={(e) => handlePositionChange(e.target.value)}
              className="w-full border-2 border-white/25 bg-[#15151E] px-3 py-2.5 text-sm font-medium text-white focus:border-[#E10600] focus:outline-none"
            >
              {F1_POINTS_SYSTEM.map((item) => (
                <option key={item.position} value={item.position}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <label className="flex cursor-pointer items-center justify-between border-2 border-white/15 bg-[#15151E] px-3.5 py-2.5 hover:border-white/40">
              <span className="flex items-center gap-2 text-sm font-medium text-white">
                <Zap className="h-4 w-4 text-[#A855F7]" />
                Быстрый круг (+1 очко)
              </span>
              <input
                type="checkbox"
                checked={fastestLap}
                onChange={(e) => setFastestLap(e.target.checked)}
                className="h-4 w-4 accent-[#E10600]"
              />
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex cursor-pointer items-center justify-between border-2 border-white/15 bg-[#15151E] px-3.5 py-2.5 hover:border-white/40">
                <span className="text-sm font-medium text-white">Победа (+1)</span>
                <input
                  type="checkbox"
                  checked={isWin}
                  onChange={(e) => {
                    setIsWin(e.target.checked);
                    if (e.target.checked) setIsPodium(true);
                  }}
                  className="h-4 w-4 accent-[#E10600]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between border-2 border-white/15 bg-[#15151E] px-3.5 py-2.5 hover:border-white/40">
                <span className="text-sm font-medium text-white">Подиум (+1)</span>
                <input
                  type="checkbox"
                  checked={isPodium}
                  onChange={(e) => setIsPodium(e.target.checked)}
                  className="h-4 w-4 accent-[#E10600]"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between border-2 border-black bg-white px-4 py-3 text-black">
            <span className="font-display text-xs font-bold tracking-widest uppercase">
              Будет начислено
            </span>
            <div className="flex items-center gap-3 font-display text-sm font-bold tabular-nums">
              <span>+{totalPoints} PTS</span>
              {isWin && <span className="text-[#E10600]">+1 WIN</span>}
              {isPodium && <span className="text-black/70">+1 POD</span>}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-white/25 bg-transparent px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white/80 hover:border-white hover:text-white cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 border-2 border-black bg-[#E10600] px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[4px_4px_0px_0px_#FFFFFF] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 cursor-pointer"
            >
              {totalPoints > 0 || isWin || isPodium ? (
                <Check className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <Plus className="h-4 w-4" strokeWidth={2.5} />
              )}
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
