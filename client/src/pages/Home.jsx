import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Help is one phone call away.</h1>
            <p className="lead">
              Rights, government schemes, helplines and support organizations for women, gathered in one place and easy to search.
            </p>
            <div className="row">
              <Link className="btn btn-ink" to="/resources">Browse all resources</Link>
              <a className="btn btn-line" href="tel:112">In danger now? Call 112</a>
            </div>
          </div>
          <a className="hero-call" href="tel:181" aria-label="Call the Women Helpline, 181">
            <span className="num">181</span>
            <span className="cap">Women Helpline. Free, answered 24 hours a day.</span>
          </a>
        </div>
      </section>

      <section className="wrap page">
        <h2>What are you looking for?</h2>
        <div className="grid4">
          {CATEGORIES.map((c) => (
            <Link key={c.value} to={`/resources?category=${c.value}`} className="tile" style={{ '--c': c.color }}>
              <strong>{c.label}</strong>
              <span>{c.blurb}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
