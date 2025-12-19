export const API_URL = "http://127.0.0.1:8000";

export async function api(path, method = "GET", body = null) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : null
  });

  return await res.json();
}
