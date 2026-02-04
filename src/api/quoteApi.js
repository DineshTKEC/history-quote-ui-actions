const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9026';

export async function fetchToday() {
  const res = await fetch(`${BASE_URL}/quote/today`);
  if (!res.ok) throw new Error("Failed to load today's quote");
  return res.json();
}

export async function fetchHistory() {
  const res = await fetch(`${BASE_URL}/quote/history`);
  if (!res.ok) throw new Error('Failed to load quote history');
  return res.json();
}
