import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { request, logout } from '../api.js';
import { categoryOf } from '../constants.js';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await request('/resources');
        if (!cancelled) setItems(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  async function handleDelete(r) {
    if (!window.confirm(`Delete “${r.title}”? This cannot be undone.`)) return;
    try {
      await request(`/resources/${r._id}`, { method: 'DELETE', auth: true });
      setItems(items.filter((x) => x._id !== r._id));
    } catch (err) {
      if (err.status === 401) { logout(); navigate('/admin/login'); return; } // token expired
      setError(err.message);
    }
  }

  return (
    <div className="wrap page">
      <div className="bar">
        <h1>Admin dashboard</h1>
        <Link className="btn btn-ink" to="/admin/resources/new">Add resource</Link>
      </div>
      {error && <p className="alert" role="alert">{error}</p>}
      {loading ? <p>Loading…</p> : items.length === 0 ? (
        <p>No resources yet. Add the first one.</p>
      ) : (
        <div className="scroll">
          <table>
            <thead>
              <tr><th>Title</th><th>Category</th><th>Contact</th><th>Added</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id}>
                  <td><Link to={`/resources/${r._id}`}>{r.title}</Link></td>
                  <td>{categoryOf(r.category).label}</td>
                  <td>{r.contactNumber || '—'}</td>
                  <td>{new Date(r.dateAdded).toLocaleDateString('en-IN')}</td>
                  <td className="actions">
                    <Link to={`/admin/resources/${r._id}/edit`}>Edit</Link>
                    <button className="linklike danger" onClick={() => handleDelete(r)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
