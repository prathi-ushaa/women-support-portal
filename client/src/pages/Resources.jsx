import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { request } from '../api.js';
import { CATEGORIES } from '../constants.js';
import ResourceCard from '../components/ResourceCard.jsx';

export default function Resources() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const [search, setSearch] = useState('');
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

  const q = search.trim().toLowerCase();
  const shown = items.filter(
    (r) => (!category || r.category === category) && (!q || r.title.toLowerCase().includes(q))
  );

  const choose = (value) => (value ? setParams({ category: value }) : setParams({}));

  return (
    <div className="wrap page">
      <h1>Resources</h1>

      <div className="filters">
        <div className="tabs" role="group" aria-label="Filter by category">
          <button className={!category ? 'tab on' : 'tab'} onClick={() => choose('')}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c.value} className={category === c.value ? 'tab on' : 'tab'} onClick={() => choose(c.value)}>
              {c.label}
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr">Search resources by title</span>
          <input type="search" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>

      {loading && <p>Loading resources…</p>}
      {error && <p className="alert" role="alert">{error}</p>}
      {!loading && !error && (
        <>
          <p className="muted">{shown.length} {shown.length === 1 ? 'resource' : 'resources'} found</p>
          {shown.length === 0 ? (
            <p>No resources match. Try a different word or choose “All”.</p>
          ) : (
            <div className="grid3">{shown.map((r) => <ResourceCard key={r._id} resource={r} />)}</div>
          )}
        </>
      )}
    </div>
  );
}
