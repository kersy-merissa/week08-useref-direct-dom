# Week 8 – Day 4: useRef & Direct DOM Access (Refs Lab)

A React 19 + Vite page that demonstrates the main `useRef` behaviours.

## Run the project
```bash
npm install
npm run dev
```

## Parts
| Part | Component | What it shows |
|---|---|---|
| A | RefCounter.jsx | Ref changes do not re-render; state does |
| B | SearchFocus.jsx | `focus()` an input with a ref |
| C | ScrollMeasure.jsx | `scrollIntoView()` and `getBoundingClientRect()` |
| D | ConfirmDialog.jsx | Native `<dialog>` with `showModal()` |
| E | Stopwatch.jsx | Timer ID stored in a ref, cleaned up on unmount |
| F | MyInput.jsx + FocusForm.jsx | React 19 `ref` prop |
| G | TestLab.jsx | Unmount, repeated Start, missing node, StrictMode |

## Why showModal() needs a ref
`showModal()` is a browser method on the `<dialog>` element. It opens the dialog as a modal: it blocks the page, keeps focus inside, and Escape closes it. JSX cannot call it, so a ref gives us the real element.

## Self-check answers
1. One stable object with a `current` property that starts at 0.
2. No. Changing a ref does not schedule a render.
3. A ref survives between renders; a `let` variable is recreated every render.
4. When the value must be shown on the screen.
5. After React commits (attaches) the element to the page.
6. The element may not exist yet, and rendering must stay pure.
7. `scrollIntoView()`.
8. `getBoundingClientRect()`.
9. Only state requests the re-render needed to show new text.
10. By calling `play()` and `pause()` on `videoRef.current`.
11. `showModal()` and `close()`, or a form with `method="dialog"`.
12. It stores the ID without re-rendering and prevents duplicate timers.
13. In an event handler or an Effect, not during rendering.
14. Accept `ref` as a prop and pass it to the real DOM element.
15. A function used as `ref`; its cleanup removes things like a Map entry when the element is removed.
16. It only hides bugs; Effects should be safe to set up, clean up, and set up again.
