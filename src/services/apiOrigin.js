const configuredOrigin = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

export const apiOrigin = configuredOrigin || "http://localhost:5000";
export const ticTacToeOrigin = configuredOrigin || "http://127.0.0.1:5000";
