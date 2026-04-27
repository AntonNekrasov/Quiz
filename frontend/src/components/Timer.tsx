import { useEffect, useState, useCallback } from 'react';
import { Clock } from 'lucide-react';

interface TimerProps {
  startedAt: string;
  durationMinutes: number;
  onExpire: () => void;
}

export function Timer({ startedAt, durationMinutes, onExpire }: TimerProps) {
  const getRemaining = useCallback(() => {
    const deadline = new Date(startedAt).getTime() + durationMinutes * 60 * 1000;
    return Math.max(0, Math.floor((deadline - Date.now()) / 1000));
  }, [startedAt, durationMinutes]);

  const [seconds, setSeconds] = useState(getRemaining);

  useEffect(() => {
    const id = setInterval(() => {
      const rem = getRemaining();
      setSeconds(rem);
      if (rem === 0) {
        clearInterval(id);
        onExpire();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [getRemaining, onExpire]);

  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  const urgent = seconds < 300;

  return (
    <div className={`flex items-center gap-1.5 font-mono text-sm font-semibold ${urgent ? 'text-red-600' : 'text-gray-700'}`}>
      <Clock size={15} />
      {String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
    </div>
  );
}
