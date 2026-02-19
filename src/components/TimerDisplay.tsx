// Helper function to format seconds into MM:SS string
function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

interface TimerDisplayProps {
  timeLeft: number;
  mode: 'Work' | 'Break';
}

export default function TimerDisplay({ timeLeft, mode }: TimerDisplayProps) {
  const isWork = mode === 'Work';

  return (
    <div className="text-center">
      <div
        className={`text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-widest tabular-nums transition-colors duration-500 ease-in-out ${
          isWork ? 'text-rose-500' : 'text-emerald-500'
        }`}
      >
        {formatTime(timeLeft)}
      </div>
    </div>
  );
}
