import { AlertTriangle, RotateCcw, X } from 'lucide-react';

export default function ResetConfirmModal({ onClose, onConfirm }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-title"
    >
      <div className="w-full max-w-sm border-2 border-white bg-[#1E1E2B] shadow-[8px_8px_0px_0px_#000000]">
        <div className="flex items-center justify-between border-b-2 border-white/20 bg-black/40 px-5 py-4">
          <div className="flex items-center gap-2 text-[#E10600]">
            <AlertTriangle className="h-5 w-5" />
            <h2
              id="reset-title"
              className="font-display text-lg font-bold tracking-wider uppercase text-white"
            >
              Сброс сезона 2027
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

        <div className="space-y-5 p-5">
          <p className="text-sm leading-relaxed text-white/80">
            Все очки, победы и подиумы в сезоне 2027 будут сброшены до{' '}
            <strong className="font-display text-white tabular-nums">00</strong>, а данные из{' '}
            <code className="bg-black/40 px-1 py-0.5 text-xs text-white">localStorage</code>{' '}
            очищены. Это действие нельзя отменить.
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-white/25 px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white/80 hover:border-white hover:text-white cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex flex-1 items-center justify-center gap-2 border-2 border-black bg-[#E10600] px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[4px_4px_0px_0px_#FFFFFF] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Сбросить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
