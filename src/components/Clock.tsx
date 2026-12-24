import { useEffect, useState } from 'react';
import { profile } from '../data/profile.ts';

function useTime(seconds: boolean) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: seconds ? '2-digit' : undefined,
      timeZone: profile.timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [seconds]);
  return time;
}

export const ShortClock = () => <span>{useTime(false)}</span>;

/** Each digit rolls in when it changes, because its key changes with it. */
export function RollingClock() {
  return (
    <span className="clock">
      {[...useTime(true)].map((digit, i) => (
        <span key={`${i}${digit}`}>{digit}</span>
      ))}
    </span>
  );
}
