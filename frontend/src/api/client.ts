
const API = "http://localhost:8000/api";
export async function apiFetch(path: string, options: any = {}) {
  const res = await fetch(API + path, {
    ...options,
    headers: { "Content-Type": "application/json" }
  });
  return res.json();
}
