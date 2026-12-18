import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { request, logout } from '../api.js';
import { CATEGORIES } from '../constants.js';

const empty = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };

// Used for both Add (/admin/resources/new) and Edit (/admin/resources/:id/edit)
export default function ResourceForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [serverErrors, setServerErrors] = useState([]);
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!editing) return;
    let cancelled = false;
    async function load() {
      try {
        const r = await request(`/resources/${id}`);
        if (!cancelled) setForm({ title: r.title, category: r.category, description: r.description, contactNumber: r.contactNumber || '', websiteLink: r.websiteLink || '' });
      } catch (err) {
        if (!cancelled) setServerErrors([err.message]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [id, editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.category) e.category = 'Choose a category';
    if (!form.description.trim()) e.description = 'Description is required';
    else if (form.description.trim().length < 20) e.description = 'Description must be at least 20 characters';
    if (form.contactNumber && !/^[0-9+\-\s()]{3,20}$/.test(form.contactNumber)) e.contactNumber = 'Use digits, spaces, + - and brackets only';
    if (form.websiteLink) {
      try {
        const u = new URL(form.websiteLink);
        if (!['http:', 'https:'].includes(u.protocol)) throw new Error();
      } catch { e.websiteLink = 'Enter a valid URL starting with http:// or https://'; }
    }
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    setServerErrors([]);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await request(editing ? `/resources/${id}` : '/resources', { method: editing ? 'PUT' : 'POST', body: form, auth: true });
      navigate('/admin/dashboard');
    } catch (err) {
      if (err.status === 401) { logout(); navigate('/admin/login'); return; }
      setServerErrors(err.errors?.length ? err.errors : [err.message]);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <div className="wrap page"><p>Loading…</p></div>;

  return (
    <div className="wrap page narrow">
      <Link to="/admin/dashboard">← Back to dashboard</Link>
      <h1>{editing ? 'Edit resource' : 'Add resource'}</h1>
      <form onSubmit={handleSubmit} noValidate className="form">
        {serverErrors.length > 0 && <div className="alert" role="alert">{serverErrors.map((m) => <div key={m}>{m}</div>)}</div>}
        <label>Title
          <input name="title" value={form.title} onChange={change} />
          {errors.title && <span className="err">{errors.title}</span>}
        </label>
        <label>Category
          <select name="category" value={form.category} onChange={change}>
            <option value="">Choose a category</option>
            {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          {errors.category && <span className="err">{errors.category}</span>}
        </label>
        <label>Description (at least 20 characters)
          <textarea name="description" rows="5" value={form.description} onChange={change} />
          {errors.description && <span className="err">{errors.description}</span>}
        </label>
        <label>Contact number (optional, expected for helplines and organizations)
          <input name="contactNumber" value={form.contactNumber} onChange={change} inputMode="tel" />
          {errors.contactNumber && <span className="err">{errors.contactNumber}</span>}
        </label>
        <label>Website link (optional)
          <input name="websiteLink" value={form.websiteLink} onChange={change} placeholder="https://" />
          {errors.websiteLink && <span className="err">{errors.websiteLink}</span>}
        </label>
        <button className="btn btn-ink" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add resource'}</button>
      </form>
    </div>
  );
}
