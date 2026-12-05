/**
 * Axios instance for the DineFlow API.
 * - Attaches the in-memory access token to every request.
 * - On 401 (for non-auth calls) silently refreshes once through the httpOnly cookie, then retries.
 * - Unwraps the API envelope `{ success, data, meta? }` and returns `data`.
 *   Lists keep their `meta` on a non-enumerable property: `result.meta`.
 */
import axios from "axios";

// Same-origin `/api` by default (Vite proxy in dev, Nginx in Docker). Set VITE_API_URL only when
// the API lives on another origin, e.g. https://api.example.com/api
const BASE_URL = (import.meta.env.VITE_API_URL || "https://hotel-backend-1-ckly.onrender.com/api").replace(/\/$/, "");
const RESTAURANT_ID = import.meta.env.VITE_RESTAURANT_ID || "";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // sends the df_rt httpOnly refresh cookie
  timeout: 20_000,
});

/* ---------- Token storage ----------
 * The access token (short-lived, 15 min) is kept in localStorage so a page reload or a new tab stays signed in,
 * and mirrored in memory for speed. The long-lived refresh token never touches JS: it is an httpOnly cookie.
 * Trade-off: any script running on this origin could read localStorage, so keep dependencies minimal,
 * never render untrusted HTML, and keep the strict Content-Security-Policy that nginx / Static Web Apps send. */
const TOKEN_KEY = "dineflow:token";
const readStored = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null; // storage blocked (private mode, strict settings): the session then lasts until reload
  }
};
let _accessToken = readStored();
export const getAccessToken = () => _accessToken;
export const setAccessToken = (token) => {
  _accessToken = token || null;
  try {
    if (_accessToken) localStorage.setItem(TOKEN_KEY, _accessToken);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
};
export const clearAccessToken = () => setAccessToken(null);

// Keep several tabs in step: signing out (or in) in one tab updates the others.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== TOKEN_KEY) return;
    _accessToken = e.newValue || null;
    if (!e.newValue) onSessionExpired();
  });
}

/* ---------- Session-expiry hook (the auth store registers this) ---------- */
var onSessionExpired = () => {}; // hoisted: the storage listener above may fire before the handler is registered
export const setSessionExpiredHandler = (fn) => {
  onSessionExpired = typeof fn === "function" ? fn : () => {};
};

/* ---------- Request: attach token + tenant ---------- */
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (RESTAURANT_ID) config.headers["x-restaurant-id"] = RESTAURANT_ID;
  return config;
});

/* ---------- Response ---------- */
// These endpoints answer 401 for a reason the user must see (wrong password...), never trigger a refresh.
const NO_REFRESH = ["/auth/login", "/auth/register", "/auth/signup", "/auth/refresh", "/auth/logout", "/auth/forgot-password", "/auth/reset-password", "/auth/verify-email"];
const skipRefresh = (url = "") => NO_REFRESH.some((p) => url.startsWith(p));

let refreshPromise = null;

/** One shared refresh call, so parallel 401s do not rotate the cookie several times. */
export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${BASE_URL}/auth/refresh`, {}, { withCredentials: true, headers: RESTAURANT_ID ? { "x-restaurant-id": RESTAURANT_ID } : {} })
      .then((res) => res.data?.data ?? res.data) // { user, restaurant, accessToken }
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

api.interceptors.response.use(
  (res) => {
    const body = res.data;
    // 204 No Content or non-JSON bodies
    if (body === "" || body === null || body === undefined || typeof body !== "object") return body;
    if (!("data" in body)) return body;
    const data = body.data;
    if (body.meta && data && typeof data === "object") {
      try {
        Object.defineProperty(data, "meta", { value: body.meta, enumerable: false });
      } catch {
        /* frozen / primitive: ignore */
      }
    }
    return data;
  },
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && original && !original._retry && !skipRefresh(original.url)) {
      original._retry = true;
      try {
        const session = await refreshSession();
        setAccessToken(session.accessToken);
        original.headers.Authorization = `Bearer ${session.accessToken}`;
        return api(original);
      } catch (refreshErr) {
        clearAccessToken();
        onSessionExpired();
        return Promise.reject(refreshErr);
      }
    }
    return Promise.reject(error);
  },
);

/** Readable message from any error. Field errors: `getFieldErrors(err)` → { email: "..." } */
export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === "ECONNABORTED") return "The server took too long to respond. Please try again.";
  if (error?.request && !error?.response) return "Cannot reach the server. Check your connection and try again.";
  return error?.message || fallback;
}

export function getFieldErrors(error) {
  const errors = error?.response?.data?.errors;
  return errors && typeof errors === "object" ? errors : {};
}
