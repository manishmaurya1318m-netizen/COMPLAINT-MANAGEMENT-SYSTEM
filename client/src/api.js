// Backend se baat karne ka ek hi function
// Local mein /api (vite proxy), deploy ke baad VITE_API_URL
const BASE = import.meta.env.VITE_API_URL || '/api';

export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Server se connect nahi hua');
  return data;
}