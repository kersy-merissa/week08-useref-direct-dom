import { useRef, useState } from 'react';
import Stopwatch from './Stopwatch.jsx';

// Part G – test unmounting, repeated Start clicks, missing nodes and StrictMode
export default function TestLab() {
  const [showStopwatch, setShowStopwatch] = useState(true);
  const [showInput, setShowInput] = useState(true);
  const maybeRef = useRef(null);

  function focusMaybe() {
    if (!maybeRef.current) {
      console.log('No input mounted – nothing to focus (no crash)');
      return;
    }
    maybeRef.current.focus();
  }

  return (
    <section className="part">
      <h2>Part G – Testing</h2>

      <h3>1. Unmount test</h3>
      <p className="note">Start the stopwatch, then remove it and check the Console.</p>
      <button onClick={() => setShowStopwatch((visible) => !visible)}>
        {showStopwatch ? 'Remove' : 'Show'} stopwatch
      </button>
      {showStopwatch && <Stopwatch />}

      <h3>2. Missing node test</h3>
      <button onClick={() => setShowInput((visible) => !visible)}>
        {showInput ? 'Hide' : 'Show'} input
      </button>
      {showInput && <input ref={maybeRef} aria-label="Test input" />}
      <button onClick={focusMaybe}>Focus test input</button>

      <h3>3. Two situations where state is better than a ref</h3>
      <ul>
        <li>Showing a counter or text that must update on the screen.</li>
        <li>Changing a CSS class or showing/hiding content based on a condition.</li>
      </ul>
    </section>
  );
}