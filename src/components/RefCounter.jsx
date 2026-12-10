import { useRef, useState } from 'react';

// Part A – compare a local variable, useState and useRef
export default function RefCounter() {
  const clicksRef = useRef(0); // remembered between renders, NOT shown automatically
  const [shown, setShown] = useState(0); // shown on the screen

  function recordClick() {
    clicksRef.current += 1; // no re-render happens here
    console.log('Ref value:', clicksRef.current);
  }

  function showClicks() {
    setShown(clicksRef.current); // state change → React re-renders
  }

  return (
    <section className="part">
      <h2>Part A – Variable vs State vs Ref</h2>

      <table>
        <thead>
          <tr>
            <th>Tool</th>
            <th>Survives renders?</th>
            <th>Change causes re-render?</th>
            <th>Best use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>let variable</td>
            <td>No</td>
            <td>No</td>
            <td>Temporary calculation</td>
          </tr>
          <tr>
            <td>useState</td>
            <td>Yes</td>
            <td>Yes</td>
            <td>Data the user sees</td>
          </tr>
          <tr>
            <td>useRef</td>
            <td>Yes</td>
            <td>No</td>
            <td>DOM node, timer ID</td>
          </tr>
        </tbody>
      </table>

      <button onClick={recordClick}>Record click</button>
      <button onClick={showClicks}>Show recorded count</button>
      <p>Shown count: {shown}</p>

      <p className="note">
        Why the display does not change: changing clicksRef.current does not tell
        React to re-render. Only setShown (state) updates the screen.
      </p>
    </section>
  );
}