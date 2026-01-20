import { apiFetch } from "./client";

export type MeResponse =
  | { authenticated: false }
  | { authenticated: true; user: { id: string; provider: string; providerUserId: string } };

export async function fetchMe(): Promise<MeResponse> {
  const res = await apiFetch("/me", { method: "GET" });
  const data = (await res.json()) as MeResponse;
  return data;
}

export function startPinterestOAuth(returnTo: string = "/") {
  const API = import.meta.env.VITE_API_ORIGIN as string;
  // Full-page redirect (OAuth needs real navigation)
  window.location.href = `${API}/auth/pinterest/start?returnTo=${encodeURIComponent(returnTo)}`;
}
