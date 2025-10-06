import type { AuthProvider } from 'react-admin';

console.log('Environment variables:', import.meta.env);
console.log('VITE_API_URL:', import.meta.env.VITE_API_URL);

const API_BASE = import.meta.env.VITE_API_URL || 'https://internship-react-admin.purrweb.net';
const TOKEN_KEY = import.meta.env.VITE_AUTH_TOKEN_KEY || 'admin_token';
const USER_KEY = import.meta.env.VITE_USER_KEY || 'admin_user';

if (!API_BASE) {
  throw new Error('VITE_API_URL is not defined in environment variables');
}

export const signIn = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/auth/admin/sign-in`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const body = await res.json();
  console.log("LOGIN RESPONSE:", body);

  if (!res.ok) {
    const message = body?.message ?? 'Login failed';
    throw new Error(message);
  }

  const token = body.accessToken;

  if (!token) {
    throw new Error('Token not found in login response');
  }

  localStorage.setItem(TOKEN_KEY, token);
  console.log('Saved token to:', TOKEN_KEY);
  if (body.user) {
    localStorage.setItem(USER_KEY, JSON.stringify(body.user));
  }

  return { token, user: body.user };
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const authProvider: AuthProvider = {
  login: async ({ username, password }) => {
    try {
      await signIn(username, password);
      return Promise.resolve();
    } catch (err) {
      return Promise.reject(err);
    }
  },

  logout: async () => {
    logout();
    return Promise.resolve();
  },

  checkAuth: async () => {
    const token = getToken();
    if (!token) {
      return Promise.reject();
    }
    return Promise.resolve();
  },

  getPermissions: async () => {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      const user = JSON.parse(raw);
      return user?.roles ?? user?.role ?? null;
    } catch {
      return null;
    }
  },

  checkError: (error) => {
    const status = (error && (error.status || error.statusCode)) ?? null;
    if (status === 401 || status === 403) {
      logout();
      return Promise.reject();
    }
    return Promise.resolve();
  },

  getIdentity: async () => {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return Promise.resolve({});
    try {
      const user = JSON.parse(raw);
      return Promise.resolve(user || {});
    } catch {
      return Promise.resolve({});
    }
  }
};