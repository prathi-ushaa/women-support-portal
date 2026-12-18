import { Link } from 'react-router-dom';
import { categoryOf } from '../constants.js';

export default function ResourceCard({ resource }) {
  const cat = categoryOf(resource.category);
  return (
    <article className="card" style={{ '--c': cat.color }}>
      <span className="tag">{cat.label}</span>
      <h3>{resource.title}</h3>
      <p className="clamp">{resource.description}</p>
      <div className="card-foot">
        {resource.contactNumber && <a className="phone" href={`tel:${resource.contactNumber}`}>{resource.contactNumber}</a>}
        <Link to={`/resources/${resource._id}`}>View details</Link>
      </div>
    </article>
  );
}
