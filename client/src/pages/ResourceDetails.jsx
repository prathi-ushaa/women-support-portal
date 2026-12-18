import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { request } from '../api.js';
import { categoryOf } from '../constants.js';

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await request(`/resources/${id}`);
        if (!cancelled) setResource(data);
      } catch (err) {
        if (!cancelled) setError(err.status === 404 || err.status === 400 ? 'This resource could not be found.' : err.message);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [id]);

  if (error) return <div className="wrap page"><p className="alert" role="alert">{error}</p><Link to="/resources">Back to resources</Link></div>;
  if (!resource) return <div className="wrap page"><p>Loading…</p></div>;

  const cat = categoryOf(resource.category);
  return (
    <div className="wrap page narrow">
      <Link to={`/resources?category=${resource.category}`}>← Back to {cat.label}</Link>
      <article className="detail" style={{ '--c': cat.color }}>
        <span className="tag">{cat.label}</span>
        <h1>{resource.title}</h1>
        <p className="body">{resource.description}</p>
        <dl>
          {resource.contactNumber && (<><dt>Contact number</dt><dd><a className="phone" href={`tel:${resource.contactNumber}`}>{resource.contactNumber}</a></dd></>)}
          {resource.websiteLink && (<><dt>Website</dt><dd><a href={resource.websiteLink} target="_blank" rel="noopener noreferrer">{resource.websiteLink}</a></dd></>)}
          <dt>Added on</dt>
          <dd>{new Date(resource.dateAdded).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
        </dl>
      </article>
    </div>
  );
}
