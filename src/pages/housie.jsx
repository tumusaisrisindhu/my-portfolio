import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { History, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Link } from "react-router-dom";
import { apiOrigin } from "../services/apiOrigin";

const api = `${apiOrigin}/housie`;
const numbers = Array.from({ length: 90 }, (_, index) => index + 1);

export default function HousiePage() {
  const [called, setCalled] = useState([]);
  const [autoPlay, setAutoPlay] = useState(false);
  const [delay, setDelay] = useState(3000);
  const [sound, setSound] = useState(true);
  const [dialog, setDialog] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const requestInProgress = useRef(false);

  const draw = useCallback(async () => {
    if (requestInProgress.current) return;
    requestInProgress.current = true;
    setBusy(true);
    setError("");
    try {
      const { data } = await axios.post(`${api}/generate`);
      if (!data) {
        setAutoPlay(false);
        return;
      }
      setCalled([...data.generated_numbers].reverse());
      if (data.remaining_count === 0) setAutoPlay(false);
      if (sound && window.speechSynthesis) {
        const speech = new SpeechSynthesisUtterance(String(data.current_number));
        speech.rate = 0.9;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
      }
    } catch {
      setError("Could not draw a number. Please try again.");
      setAutoPlay(false);
    } finally {
      requestInProgress.current = false;
      setBusy(false);
    }
  }, [sound]);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(draw, delay);
    return () => clearInterval(interval);
  }, [autoPlay, draw, delay]);

  async function loadHistory() {
    if (requestInProgress.current) return;
    setDialog("history");
    requestInProgress.current = true;
    setBusy(true);
    setError("");
    try {
      const { data } = await axios.get(`${api}/history`);
      setCalled(data);
    } catch {
      setError("Could not load the number history.");
    } finally {
      requestInProgress.current = false;
      setBusy(false);
    }
  }

  async function reset() {
    if (requestInProgress.current) return;
    requestInProgress.current = true;
    setBusy(true);
    setAutoPlay(false);
    setError("");
    try {
      await axios.post(`${api}/reset`);
      setCalled([]);
      setDialog(null);
      window.speechSynthesis?.cancel();
    } catch {
      setError("Could not reset the game. Please try again.");
    } finally {
      requestInProgress.current = false;
      setBusy(false);
    }
  }

  const finished = called.length >= numbers.length;
  return (
    <div className="housie-panel">
      <div className="housie-status">
        <div>
          <p className="mono">Current Number</p>
          <output className="housie-number">{called[0] ?? "—"}</output>
        </div>
        <div>
          <p className="mono">Recent Calls</p>
          <div className="recent-calls">{called.slice(0, 5).map((number) => <span key={number}>{number}</span>)}</div>
          <p>{finished ? "All numbers have been called." : `${called.length} of 90 called`}</p>
        </div>
      </div>
      <div className="actions housie-controls">
        <button className="button primary" type="button" disabled={busy || finished} onClick={draw}><Play size={16} /> Draw Number</button>
        <button className="button secondary" type="button" aria-pressed={autoPlay} disabled={finished} onClick={() => setAutoPlay(!autoPlay)}>
          {autoPlay ? <><Pause size={16} /> Pause Auto</> : <><Play size={16} /> Auto Play</>}
        </button>
        <label className="housie-speed">Speed
          <select value={delay} onChange={(event) => setDelay(Number(event.target.value))}>
            {[3000, 5000, 7000].map((value) => <option key={value} value={value}>{value / 1000} sec</option>)}
          </select>
        </label>
        <button className="social" type="button" aria-label={sound ? "Mute numbers" : "Unmute numbers"} onClick={() => {
          if (sound) window.speechSynthesis?.cancel();
          setSound(!sound);
        }}>{sound ? <Volume2 size={19} /> : <VolumeX size={19} />}</button>
        <button className="button secondary" type="button" disabled={busy} onClick={loadHistory}><History size={16} /> History</button>
        <button className="button secondary" type="button" onClick={() => setDialog("exit")}>Exit</button>
      </div>
      {error && <p className="form-status error" role="alert">{error}</p>}
      <div className="housie-board" role="group" aria-label="Housie number board">
        {numbers.map((number) => <span key={number} data-called={called.includes(number)} aria-label={called.includes(number) ? `${number}, called` : undefined}>{number}</span>)}
      </div>
      <Dialog open={Boolean(dialog)} onClose={() => setDialog(null)} className="app-dialog">
        <div className="dialog-shade" />
        <div className="dialog-center">
          <DialogPanel className="dialog-content surface">
            <DialogTitle>{dialog === "history" ? "Number History" : "Exit Game?"}</DialogTitle>
            {dialog === "history" ? (
              <>
                {busy && <p role="status">Loading history…</p>}
                {!busy && !error && called.length === 0 && <p>No numbers have been called.</p>}
                <div className="recent-calls">{called.map((number) => <span key={number}>{number}</span>)}</div>
                <button className="button secondary" type="button" onClick={() => setDialog(null)}>Close</button>
              </>
            ) : (
              <div className="actions">
                <button className="button primary" type="button" onClick={() => setDialog(null)}>Resume Game</button>
                <button className="button secondary" type="button" disabled={busy} onClick={reset}><RotateCcw size={16} /> Start New Game</button>
                <Link className="button secondary" to="/projects/games">Exit Game</Link>
              </div>
            )}
            {error && <p className="form-status error" role="alert">{error}</p>}
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
}
