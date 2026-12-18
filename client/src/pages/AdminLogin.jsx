import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { request, saveLogin, isLoggedIn } from '../api.js';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  if (isLoggedIn()) return <Navigate to="/admin/dashboard" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function validate() {
    const e = {};
    if (!form.email.trim()) e.email = 'Enter your email';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Enter your password';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    setServerError('');
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      const data = await request('/auth/login', { method: 'POST', body: form });
      saveLogin(data.token, data.admin);
      navigate('/admin/dashboard');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wrap page narrow">
      <h1>Admin login</h1>
      <form onSubmit={handleSubmit} noValidate className="form">
        {serverError && <p className="alert" role="alert">{serverError}</p>}
        <label>Email
          <input name="email" type="email" value={form.email} onChange={change} autoComplete="username" />
          {errors.email && <span className="err">{errors.email}</span>}
        </label>
        <label>Password
          <input name="password" type="password" value={form.password} onChange={change} autoComplete="current-password" />
          {errors.password && <span className="err">{errors.password}</span>}
        </label>
        <button className="btn btn-ink" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
    </div>
  );
}
