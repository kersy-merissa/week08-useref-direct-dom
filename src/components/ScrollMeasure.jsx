import { useRef, useState } from 'react';

// Part C – scroll to an element and measure an element
export default function ScrollMeasure() {
  const detailsRef = useRef(null);
  const boxRef = useRef(null);
  const [measurement, setMeasurement] = useState('Not measured');

  function goToDetails() {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  function measure() {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    // The size must appear on screen, so it goes into state
    setMeasurement(`${Math.round(rect.width)} × ${Math.round(rect.height)} px`);
  }

  return (
    <section className="part">
      <h2>Part C – Scroll and measure</h2>

      <button onClick={goToDetails}>Go to details</button>

      <div style={{ height: 600, background: '#f1f5f9', padding: 16, borderRadius: 8 }}>
        Long area… scroll down ↓
      </div>

      <section ref={detailsRef}>
        <h3>Important details</h3>
        <p>You arrived here with scrollIntoView().</p>
      </section>

      <div
        ref={boxRef}
        style={{ width: 220, padding: 16, border: '1px solid #0f172a', margin: '12px 0' }}
      >
        A box to measure
      </div>
      <button onClick={measure}>Measure</button>
      <p>Size: {measurement}</p>
    </section>
  );
}