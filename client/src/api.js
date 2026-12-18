const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getToken = () => localStorage.getItem('token');
export const isLoggedIn = () => Boolean(getToken());
export const saveLogin = (token, admin) => {
  localStorage.setItem('token', token);
  localStorage.setItem('adminName', admin.name);
};
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('adminName');
};

// One helper for every API call (Fetch API + async/await)
export async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Can't reach the server. Check your internet connection or try again in a minute.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.message || 'Something went wrong');
    err.status = res.status;
    err.errors = data?.errors || [];
    throw err;
  }
  return data;
}
