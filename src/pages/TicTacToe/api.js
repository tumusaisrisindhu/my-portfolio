import { ticTacToeOrigin } from "../../services/apiOrigin";

const BASE_URL = `${ticTacToeOrigin}/api/tic-tac-toe`;

export async function getGameState() {
  const response = await fetch(`${BASE_URL}/state`);
  if (!response.ok) throw new Error("Game request failed");
  return response.json();
}

export async function makeMove(index) {
  const response = await fetch(`${BASE_URL}/move`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ index }),
  });

  if (!response.ok) throw new Error("Game request failed");
  return response.json();
}

export async function resetGame() {
  const response = await fetch(`${BASE_URL}/reset`, {
    method: "POST",
  });

  if (!response.ok) throw new Error("Game request failed");
  return response.json();
}

export async function updatePlayer(symbol, name) {
  const response = await fetch(`${BASE_URL}/player`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      symbol,
      name,
    }),
  });

  if (!response.ok) throw new Error("Game request failed");
  return response.json();
}
