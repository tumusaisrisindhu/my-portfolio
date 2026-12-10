import Square from "./Square";

export default function Board({ board, disabled, onSquareClick }) {
  return (
    <div className="tic-board" role="group" aria-label="Tic-tac-toe board">
      {board.map((cell, index) => <Square key={index} value={cell} index={index} disabled={disabled} onClick={() => onSquareClick(index)} />)}
    </div>
  );
}
