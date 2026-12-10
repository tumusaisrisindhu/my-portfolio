import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import Board from "./components/Board";
import PlayerCard from "./components/PlayerCard";
import WinnerModal from "./components/WinnerModal";
import { getGameState, makeMove, resetGame, updatePlayer } from "./api";

export default function TicTacToePage() {
  const [game, setGame] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getGameState().then((data) => {
      if (active) setGame(data);
    }).catch(() => {
      if (active) setError("Could not load the game. Refresh to try again.");
    });
    return () => { active = false; };
  }, []);

  async function update(request) {
    if (busy) return false;
    setBusy(true);
    setError("");
    try {
      setGame(await request());
      return true;
    } catch {
      setError("The game could not be updated. Please try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  if (!game) return error ? <p className="app-error" role="alert">{error}</p> : <p className="app-loading" role="status">Loading game…</p>;

  return (
    <div className="tic-panel">
      <div className="player-grid">
        {["X", "O"].map((symbol) => <PlayerCard key={symbol} symbol={symbol} playerName={game.players[symbol]} active={game.current_player === symbol}
          onSave={(name) => update(() => updatePlayer(symbol, name))} busy={busy} />)}
      </div>
      <p className="turn-status" role="status">Current turn <strong>{game.players[game.current_player]} ({game.current_player})</strong></p>
      <Board board={game.board} disabled={busy || Boolean(game.winner || game.is_tie)} onSquareClick={(index) => update(() => makeMove(index))} />
      {error && <p className="form-status error" role="alert">{error}</p>}
      <button className="button secondary" type="button" disabled={busy} onClick={() => update(resetGame)}><RotateCcw size={16} /> Restart Game</button>
      {(game.winner || game.is_tie) && <WinnerModal isTie={game.is_tie} playerName={game.players[game.winner]} error={error} busy={busy} onReset={() => update(resetGame)} />}
    </div>
  );
}
