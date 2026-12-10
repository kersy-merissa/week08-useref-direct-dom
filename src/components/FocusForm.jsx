import { useRef } from 'react';
import MyInput from './MyInput.jsx';

// Part F – the parent owns the ref and passes it to MyInput
export default function FocusForm() {
  const nameRef = useRef(null);

  return (
    <section className="part">
      <h2>Part F – Ref prop (React 19)</h2>
      <MyInput ref={nameRef} label="Full name" placeholder="Your name" />
      <button onClick={() => nameRef.current?.focus()}>Focus name</button>
      <p className="note">
        No forwardRef needed: in React 19 a function component receives ref as a prop.
      </p>
    </section>
  );
}