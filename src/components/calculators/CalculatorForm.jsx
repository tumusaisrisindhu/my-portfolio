import { useState } from "react";
import ResultCard from "./ResultCard";

export default function CalculatorForm({ title, fields, calculate, results, formula, explanation }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setLoading(true);
    setError("");
    try {
      const data = await calculate(fields);
      if (data.error) {
        setResult(null);
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setResult(null);
      setError(err.response?.data?.error || "Could not finish the calculation. Check your inputs and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="calculator-grid">
      <form onSubmit={submit} className="calculator-form tool-form">
        <h2>{title}</h2>
        {fields.map(({ name, label, options, initial }) => (
          <label key={name}>
            {label}
            {options ? (
              <select name={name} defaultValue={initial}>
                {options.map((option) => {
                  const [value, text] = Array.isArray(option) ? option : [option, option.replace(/^./, (letter) => letter.toUpperCase())];
                  return <option value={value} key={value}>{text}</option>;
                })}
              </select>
            ) : <input name={name} type="number" required step="any" />}
          </label>
        ))}
        <button className="button primary" disabled={loading}>{loading ? "Calculating…" : "Calculate"}</button>
        {error && <p className="form-status error" role="alert">{error}</p>}
      </form>
      <div className="calculator-results">
        <div className="formula-card">
          <h3>Formula</h3>
          <p className="formula-title">{formula}</p>
          <p>{explanation}</p>
        </div>
        {result && results.map(([key, label]) => <ResultCard key={key} title={typeof label === "function" ? label(result) : label} value={result[key]} />)}
      </div>
    </div>
  );
}
