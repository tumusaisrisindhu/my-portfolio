import { useState } from "react";
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Search, Sun } from "lucide-react";

function conditionFor(code) {
  if (code === 0) return [Sun, "Clear sky"];
  if (code === 1 || code === 2) return [CloudSun, "Partly cloudy"];
  if (code === 3) return [Cloud, "Overcast"];
  if (code === 45 || code === 48) return [CloudFog, "Fog"];
  if (code >= 95) return [CloudLightning, "Thunderstorms"];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return [CloudSnow, "Snow"];
  if (code >= 51 && code <= 82) return [CloudRain, code < 60 ? "Drizzle" : "Rain"];
  return [Cloud, "Conditions unavailable"];
}

async function readWeather(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Weather service unavailable");
  return response.json();
}

export default function WeatherPage() {
  const [query, setQuery] = useState("");
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(event) {
    event.preventDefault();
    if (loading) return;
    const name = query.trim();
    if (name.length < 2) {
      setError("Enter a city name with at least two characters.");
      return;
    }

    setLoading(true);
    setError("");
    setReport(null);
    try {
      const signal = AbortSignal.timeout(12000);
      const location = new URLSearchParams({ name, count: "1", language: "en" });
      const { results } = await readWeather(`https://geocoding-api.open-meteo.com/v1/search?${location}`, signal);
      if (!results?.length) {
        setError(`No city found for “${name}”. Check the spelling and try again.`);
        return;
      }

      const city = results[0];
      const params = new URLSearchParams({
        latitude: city.latitude,
        longitude: city.longitude,
        current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
      });
      const { current, current_units: units } = await readWeather(`https://api.open-meteo.com/v1/forecast?${params}`, signal);
      if (!current || !units) throw new Error("Current conditions unavailable");
      setReport({ city: [city.name, city.country].filter(Boolean).join(", "), current, units });
    } catch {
      setError("Weather is temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const [Icon, condition] = conditionFor(report?.current.weather_code);

  return (
    <div className="tool-panel">
      <form className="tool-form" onSubmit={search}>
        <div className="tool-row">
          <label>City<input type="search" required placeholder="e.g. Hyderabad" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <button type="submit" className="button primary" disabled={loading}><Search size={17} /> Search</button>
        </div>
        {loading && <p className="form-status" role="status">Loading current weather…</p>}
        {error && <p className="form-status error" role="alert">{error}</p>}
      </form>
      {report && (
        <div className="tool-result" aria-live="polite">
          <div className="weather-heading">
            <Icon size={44} aria-hidden="true" />
            <div>
              <h2>{report.city}</h2>
              <strong>{report.current.temperature_2m}{report.units.temperature_2m}</strong>
              <p>{condition}</p>
            </div>
          </div>
          <dl className="weather-metrics">
            <div><dt>Humidity</dt><dd>{report.current.relative_humidity_2m}{report.units.relative_humidity_2m}</dd></div>
            <div><dt>Wind</dt><dd>{report.current.wind_speed_10m} {report.units.wind_speed_10m}</dd></div>
          </dl>
        </div>
      )}
      <p className="attribution">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></p>
    </div>
  );
}
