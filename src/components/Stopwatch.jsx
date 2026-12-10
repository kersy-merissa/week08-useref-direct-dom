import { useEffect, useRef, useState } from 'react';

// Part E – store the timer ID in a ref
export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0); // shown on screen → state
  const intervalRef = useRef(null); // timer ID, not shown → ref

  function start() {
    if (intervalRef.current !== null) return; // already running → no second timer
    intervalRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  }

  function stop() {
    if (intervalRef.current === null) return;
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function reset() {
    stop();
    setSeconds(0);
  }

  // Cleanup: stop the timer when the component is removed from the page
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        console.log('Stopwatch unmounted – timer cleared');
      }
    };
  }, []);

  return (
    <section className="part">
      <h2>Part E – Stopwatch</h2>
      <p>Seconds: {seconds}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </section>
  );
}