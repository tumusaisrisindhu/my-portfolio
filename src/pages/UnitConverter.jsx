import { useEffect, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import axios from "axios";
import { apiOrigin } from "../services/apiOrigin";

export default function UnitConverter() {
  const [config, setConfig] = useState({});
  const [category, setCategory] = useState("");
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [result, setResult] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [converting, setConverting] = useState(false);

  function selectCategory(next, options) {
    setCategory(next);
    setFromUnit(options[next]?.[0] || "");
    setToUnit(options[next]?.[1] || options[next]?.[0] || "");
    setResult(null);
  }

  useEffect(() => {
    const controller = new AbortController();
    axios.get(`${apiOrigin}/converter-config`, { signal: controller.signal })
      .then(({ data }) => {
        setConfig(data);
        selectCategory(Object.keys(data)[0] || "", data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Could not load the conversion categories.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function convert(event) {
    event.preventDefault();
    if (converting) return;
    setConverting(true);
    setResult(null);
    setError("");
    try {
      const { data } = await axios.post(`${apiOrigin}/convert`, { value, from_unit: fromUnit, to_unit: toUnit, category });
      setResult({ value: data.result, from: fromUnit, to: toUnit, input: value });
    } catch (err) {
      setError(err.response?.data?.error || "Conversion failed. Check the value and try again.");
    } finally {
      setConverting(false);
    }
  }

  const categories = Object.keys(config).filter((item) => item === category || item.toLowerCase().includes(search.trim().toLowerCase()));
  const units = (config[category] || []).map((unit) => <option key={unit} value={unit}>{unit}</option>);

  return (
    <div className="tool-panel">
      <form className="tool-form" onSubmit={convert}>
        <label>Find a category<input type="search" value={search} placeholder="Filter categories" onChange={(event) => setSearch(event.target.value)} /></label>
        <label>Category
          <select disabled={!category} value={category} onChange={(event) => selectCategory(event.target.value, config)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Value<input type="number" step="any" required value={value} onChange={(event) => setValue(event.target.value)} /></label>
        <div className="tool-row">
          <label>From<select disabled={!category} value={fromUnit} onChange={(event) => setFromUnit(event.target.value)}>{units}</select></label>
          <button type="button" className="social" aria-label="Swap units" disabled={!category} onClick={() => {
            setFromUnit(toUnit);
            setToUnit(fromUnit);
            setResult(null);
          }}><ArrowLeftRight size={17} /></button>
          <label>To<select disabled={!category} value={toUnit} onChange={(event) => setToUnit(event.target.value)}>{units}</select></label>
        </div>
        <button className="button primary" disabled={!category || loading || converting}>{converting ? "Converting…" : "Convert"}</button>
        {loading && <p className="form-status" role="status">Loading conversion categories…</p>}
        {error && <p className="form-status error" role="alert">{error}</p>}
      </form>
      {result && <div className="tool-result"><p>{result.input} {result.from} equals</p><output>{result.value} {result.to}</output></div>}
    </div>
  );
}
