import { useRef } from 'react';

// Part B – focus an input with a ref
export default function SearchFocus() {
  const searchRef = useRef(null);

  function focusSearch() {
    // ?. prevents a crash if the input is not on the page
    searchRef.current?.focus();
  }

  return (
    <section className="part">
      <h2>Part B – Focus an input</h2>
      <form onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="search">Search</label>
        <input id="search" ref={searchRef} type="text" placeholder="Type here..." />
        <button type="button" onClick={focusSearch}>
          Focus search
        </button>
      </form>
    </section>
  );
}