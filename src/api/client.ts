export const API_ORIGIN = import.meta.env.VITE_API_ORIGIN as string;

export async function apiFetch(path: string, init: RequestInit = {}) {
  const res = await fetch(`${API_ORIGIN}${path}`, {
    ...init,
    credentials: "include", // IMPORTANT for HttpOnly cookie JWT
    headers: {
      ...(init.headers ?? {}),
      "Content-Type": "application/json",
    },
  });

  // You can handle 401/403 here if you want
  return res;
}
