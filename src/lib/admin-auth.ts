const ADMIN_TOKEN_KEY = "lux_admin_token";

export function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function setAdminToken(token: string) {
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

export function isAdminLoggedIn(): boolean {
  return !!getAdminToken();
}

const getBaseUrl = () =>
  import.meta.env.VITE_SUPABASE_URL ||
  `https://${import.meta.env.VITE_SUPABASE_PROJECT_ID || "your-project-ref"}.supabase.co`;

export async function adminLogin(password: string): Promise<boolean> {
  const res = await fetch(
    `${getBaseUrl()}/functions/v1/admin-login`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }
  );
  if (!res.ok) return false;
  const data = await res.json();
  if (data.token) {
    setAdminToken(data.token);
    return true;
  }
  return false;
}

export async function adminApi(
  action: string,
  table: string,
  data?: Record<string, unknown> | any
) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${getBaseUrl()}/functions/v1/admin-api`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, action, table, data }),
    }
  );

  if (res.status === 401) {
    clearAdminToken();
    throw new Error("Session expired");
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "API error");
  }

  return res.json();
}
