import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="item-card">
      <div className="book-icon" aria-hidden="true">📚</div>
      <div className="card-content">
        <p className="category">{item.category}</p>
        <h2>{item.name}</h2>
        <p className="muted">By {item.author}</p>
        <Link className="button small-button" to={`/items/${item.id}`}>
          View details
        </Link>
      </div>
    </article>
  );
}
