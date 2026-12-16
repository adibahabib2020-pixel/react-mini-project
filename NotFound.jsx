import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty-message">
      <p className="eyebrow">404 ERROR</p>
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link to="/" className="button">Go home</Link>
    </section>
  );
}
