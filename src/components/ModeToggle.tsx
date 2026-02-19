interface ModeToggleProps {
  mode: 'Work' | 'Break';
  onModeSwitch: (newMode: 'Work' | 'Break') => void;
}

export default function ModeToggle({ mode, onModeSwitch }: ModeToggleProps) {
  const isWork = mode === 'Work';

  return (
    <div
      className={`flex rounded-lg bg-neutral-900 border p-1 transition-colors duration-500 ease-in-out ${
        isWork ? 'border-rose-500/50' : 'border-emerald-500/50'
      }`}
    >
      <button
        type="button"
        onClick={() => onModeSwitch('Work')}
        aria-label="Switch to Work mode"
        className={`flex-1 px-6 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 ${
          mode === 'Work'
            ? 'bg-rose-500/20 text-rose-400 focus:ring-rose-500/50'
            : 'text-zinc-500 hover:text-neutral-300'
        }`}
      >
        Work
      </button>
      <button
        type="button"
        onClick={() => onModeSwitch('Break')}
        aria-label="Switch to Break mode"
        className={`flex-1 px-6 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 ${
          mode === 'Break'
            ? 'bg-emerald-500/20 text-emerald-400 focus:ring-emerald-500/50'
            : 'text-zinc-500 hover:text-neutral-300'
        }`}
      >
        Break
      </button>
    </div>
  );
}
