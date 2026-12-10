const options = [
  ["simple-interest", "Simple Interest"], ["compound-interest", "Compound Interest"],
  ["emi", "EMI"], ["discount", "Discount"],
];

export default function CalculatorTabs({ activeCalculator, setActiveCalculator }) {
  return (
    <div className="actions calculator-tabs" role="group" aria-label="Choose a calculator">
      {options.map(([value, label]) => (
        <button type="button" key={value}
          className={`button ${activeCalculator === value ? "primary" : "secondary"}`}
          aria-pressed={activeCalculator === value} onClick={() => setActiveCalculator(value)}>
          {label}
        </button>
      ))}
    </div>
  );
}
