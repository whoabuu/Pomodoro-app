import { useState, useEffect } from 'react';
import TimerDisplay from './components/TimerDisplay';
import ModeToggle from './components/ModeToggle';
import Controls from './components/Controls';

// Timer duration constants (in seconds)
const WORK_TIME = 25 * 60; // 25 minutes
const BREAK_TIME = 5 * 60; // 5 minutes

// Helper function to format seconds into MM:SS string
function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function App() {
  const [timeLeft, setTimeLeft] = useState<number>(WORK_TIME);
  const [mode, setMode] = useState<'Work' | 'Break'>('Work');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Manual mode switch handler: stop timer, update mode, reset timeLeft
  function handleModeSwitch(newMode: 'Work' | 'Break') {
    if (newMode === mode) return;
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(newMode === 'Work' ? WORK_TIME : BREAK_TIME);
  }

  // Countdown timing logic
  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          // Timer reached 0, stop and switch mode
          setIsRunning(false);
          
          // Switch to opposite mode and reset timeLeft
          setMode((prevMode) => {
            const newMode = prevMode === 'Work' ? 'Break' : 'Work';
            const newDuration = newMode === 'Work' ? WORK_TIME : BREAK_TIME;
            setTimeLeft(newDuration);
            return newMode;
          });
          
          return 0;
        }
        
        return prevTime - 1;
      });
    }, 1000);

    // Cleanup function to clear interval
    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft]);

  // Dynamic browser tab title
  useEffect(() => {
    const formattedTime = formatTime(timeLeft);
    document.title = `(${formattedTime}) ${mode} - Pomodoro`;

    return () => {
      document.title = 'Pomodoro';
    };
  }, [timeLeft, mode]);

  const isWork = mode === 'Work';

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-neutral-950 text-neutral-100">
      <main
        className={`flex flex-col items-center gap-8 sm:gap-12 p-4 sm:p-6 md:p-8 w-full max-w-md mx-4 sm:mx-0 rounded-2xl border-2 transition-colors duration-500 ease-in-out ${
          isWork
            ? 'bg-rose-500/10 border-rose-500/50'
            : 'bg-emerald-500/10 border-emerald-500/50'
        }`}
      >
        <ModeToggle mode={mode} onModeSwitch={handleModeSwitch} />

        <TimerDisplay timeLeft={timeLeft} mode={mode} />

        <Controls
          isRunning={isRunning}
          mode={mode}
          onStart={() => setIsRunning(true)}
          onPause={() => setIsRunning(false)}
          onReset={() => {
            setIsRunning(false);
            if (mode === 'Work') {
              setTimeLeft(WORK_TIME);
            } else {
              setTimeLeft(BREAK_TIME);
            }
          }}
        />
      </main>
    </div>
  );
}

export default App;
