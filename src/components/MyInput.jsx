// Part F – a reusable input that receives ref as a normal prop (React 19)
export default function MyInput({ ref, label, ...props }) {
  return (
    <label>
      {label}{' '}
      <input ref={ref} {...props} />
    </label>
  );
}