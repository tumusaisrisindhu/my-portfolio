import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useReducedMotion } from "framer-motion";
import Confetti from "react-confetti";

export default function WinnerModal({ isTie, playerName, busy, error, onReset }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const result = isTie ? "Match drawn" : `${playerName} wins!`;

  return (
    <>
      <p className="game-result" role="status">{result}</p>
      <Dialog open={open} onClose={setOpen} className="app-dialog">
        <div className="dialog-shade" />
        {!isTie && !reduceMotion && <div className="pointer-events-none fixed inset-0" aria-hidden="true"><Confetti recycle={false} numberOfPieces={125} /></div>}
        <div className="dialog-center">
          <DialogPanel className="dialog-content surface">
            <DialogTitle>{result}</DialogTitle>
            <div className="actions">
              <button className="button primary" type="button" disabled={busy} onClick={onReset}>Play Again</button>
              <button className="button secondary" type="button" onClick={() => setOpen(false)}>View Board</button>
            </div>
            {error && <p className="form-status error" role="alert">{error}</p>}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
