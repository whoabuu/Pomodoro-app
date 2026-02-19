interface ControlsProps {
  isRunning: boolean;
  mode: 'Work' | 'Break';
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export default function Controls({
  isRunning,
  mode,
  onStart,
  onPause,
  onReset,
}: ControlsProps) {
  const isWork = mode === 'Work';

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
      <button
        type="button"
        onClick={onStart}
        disabled={isRunning}
        aria-label="Start timer"
        className={`flex-1 px-8 py-4 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 ${
          isWork ? 'focus:ring-rose-500' : 'focus:ring-emerald-500'
        } ${
          isRunning
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:scale-105 active:scale-95 hover:bg-neutral-700 hover:border-neutral-600'
        }`}
      >
        Start
      </button>
      <button
        type="button"
        onClick={onPause}
        disabled={!isRunning}
        aria-label="Pause timer"
        className={`flex-1 px-8 py-4 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 ${
          isWork ? 'focus:ring-rose-500' : 'focus:ring-emerald-500'
        } ${
          !isRunning
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:scale-105 active:scale-95 hover:bg-neutral-700 hover:border-neutral-600'
        }`}
      >
        Pause
      </button>
      <button
        type="button"
        onClick={onReset}
        aria-label="Reset timer"
        className={`flex-1 px-8 py-4 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-100 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 hover:scale-105 active:scale-95 hover:bg-neutral-700 hover:border-neutral-600 ${
          isWork ? 'focus:ring-rose-500' : 'focus:ring-emerald-500'
        }`}
      >
        Reset
      </button>
    </div>
  );
}
