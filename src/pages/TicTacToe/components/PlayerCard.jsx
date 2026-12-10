import { useState } from "react";
import { Pencil } from "lucide-react";

export default function PlayerCard({ symbol, playerName, onSave, active, busy }) {
  const [draft, setDraft] = useState(null);

  async function save(event) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    const formatted = value.charAt(0).toUpperCase() + value.slice(1);
    if (await onSave(formatted)) setDraft(null);
  }

  return (
    <div className="player-card" data-active={active}>
      <span className="mono">Player {symbol}</span>
      {draft === null ? (
        <div className="section-heading player-name">
          <strong>{playerName}</strong>
          <button className="social" type="button" aria-label={`Edit player ${symbol} name`} onClick={() => setDraft(playerName)}><Pencil size={15} /></button>
        </div>
      ) : (
        <form className="tool-form" onSubmit={save}>
          <input aria-label={`Player ${symbol} name`} required value={draft} onChange={(event) => setDraft(event.target.value)} />
          <div className="actions">
            <button className="button primary small" disabled={busy}>Save</button>
            <button className="button secondary small" type="button" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
