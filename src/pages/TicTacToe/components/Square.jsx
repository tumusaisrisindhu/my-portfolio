export default function Square({ value, index, disabled, onClick }) {
  return (
    <button type="button" className="tic-square" data-mark={value} disabled={disabled || Boolean(value)}
      aria-label={`Square ${index + 1}: ${value || "empty"}`} onClick={onClick}>
      {value}
    </button>
  );
}
