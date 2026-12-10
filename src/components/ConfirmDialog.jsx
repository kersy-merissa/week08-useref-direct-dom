import { useRef } from 'react';

// Part D – open and close a native <dialog>
export default function ConfirmDialog() {
  const dialogRef = useRef(null);

  function openDialog() {
    // showModal() is a browser method: it opens the dialog as a modal
    // (blocks the page behind, keeps focus inside, Escape closes it)
    dialogRef.current?.showModal();
  }

  return (
    <section className="part">
      <h2>Part D – Native dialog</h2>
      <button onClick={openDialog}>Open dialog</button>

      <dialog ref={dialogRef} aria-labelledby="dialog-title">
        <h3 id="dialog-title">Are you sure?</h3>
        <p>This is a native browser dialog.</p>
        {/* A form with method="dialog" closes the dialog automatically */}
        <form method="dialog">
          <button>Close</button>
        </form>
      </dialog>
    </section>
  );
}