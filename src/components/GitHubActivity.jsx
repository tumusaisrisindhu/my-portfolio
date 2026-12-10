import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Reveal from "./Reveal";
import { github, githubUser } from "../profile";

async function readJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}

async function countStars(user, signal) {
  const pages = Math.ceil(user.public_repos / 100);
  const repositories = await Promise.all(Array.from({ length: pages }, (_, index) =>
    readJson(`https://api.github.com/users/${githubUser}/repos?type=owner&per_page=100&page=${index + 1}`, signal),
  ));
  return repositories.flat().reduce((sum, repo) => sum + repo.stargazers_count, 0);
}

function Calendar({ days }) {
  const first = new Date(`${days[0].date}T00:00:00Z`);
  const leadingDays = first.getUTCDay();
  const columns = Math.ceil((days.length + leadingDays) / 7);
  const labels = days.flatMap((day, index) => {
    const date = new Date(`${day.date}T00:00:00Z`);
    return date.getUTCDate() === 1 ? [{
      label: date.toLocaleString("en", { month: "short", timeZone: "UTC" }),
      column: Math.floor((index + leadingDays) / 7) + 1,
    }] : [];
  });
  return (
    <div className="calendar-scroll" tabIndex={0} aria-label="GitHub contribution calendar">
      <div className="calendar" style={{ "--calendar-columns": columns }} role="img" aria-label={`${days.reduce((sum, day) => sum + day.count, 0)} GitHub contributions in the past year`}>
        <div className="calendar-months" aria-hidden="true">
          {labels.map(({ label, column }) => <span style={{ gridColumn: column }} key={column}>{label}</span>)}
        </div>
        <div className="calendar-days" aria-hidden="true">
          {Array.from({ length: leadingDays }, (_, index) => <span key={index} />)}
          {days.map(({ date, count, level }) => <span key={date} data-level={level} title={`${date}: ${count} contributions`} />)}
        </div>
      </div>
    </div>
  );
}

export default function GitHubActivity() {
  const [stats, setStats] = useState(null);
  const [stars, setStars] = useState(null);
  const [days, setDays] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]);
    readJson(`https://api.github.com/users/${githubUser}`, signal)
      .then((user) => {
        setStats(user);
        return countStars(user, signal).then(setStars);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStats((current) => current ?? false);
          setStars(false);
        }
      });
    const end = new Date();
    const start = new Date(end);
    start.setUTCDate(end.getUTCDate() - 364);
    const from = start.toISOString().slice(0, 10);
    const to = end.toISOString().slice(0, 10);
    readJson(`https://github-contributions-api.jogruber.de/v4/${githubUser}?y=${start.getUTCFullYear()}${start.getUTCFullYear() === end.getUTCFullYear() ? "" : `&y=${end.getUTCFullYear()}`}`, signal)
      .then(({ contributions }) => {
        const recent = contributions.filter(({ date }) => date >= from && date <= to);
        setDays(recent.length ? recent : false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setDays(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="section" aria-labelledby="github-heading">
      <Reveal className="wrap">
        <div className="section-heading">
          <h2 id="github-heading">GitHub Activity</h2>
          <a className="button secondary small" href={github} target="_blank" rel="noreferrer"><FaGithub /> View GitHub <ArrowUpRight size={15} /></a>
        </div>
        <div className="github-stats" aria-live="polite">
          {stats ? [
            ["Public repositories", stats.public_repos], ["Followers", stats.followers], ["Total stars", stars === false ? "Unavailable" : stars ?? "Loading…"],
          ].map(([label, value]) => <div className="surface" key={label}><strong>{value}</strong><span>{label}</span></div>)
            : <p>{stats === null ? "Loading GitHub statistics…" : "GitHub statistics are temporarily unavailable."}</p>}
        </div>
        <div className="surface calendar-card">
          <h3>Contributions in the past year</h3>
          {days ? <Calendar days={days} /> : <p role="status">{days === null ? "Loading contribution calendar…" : "Contribution calendar is temporarily unavailable."}</p>}
          {days && <div className="calendar-key" aria-hidden="true">Less {[0, 1, 2, 3, 4].map((level) => <span key={level} data-level={level} />)} More</div>}
        </div>
      </Reveal>
    </section>
  );
}
