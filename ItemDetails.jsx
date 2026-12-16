import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetails() {
  const { id } = useParams();
  const item = items.find((book) => book.id === Number(id));

  // Handle an invalid URL such as /items/999.
  if (!item) {
    return (
      <section className="empty-message">
        <p className="eyebrow">BOOK NOT FOUND</p>
        <h1>We could not find that book.</h1>
        <p className="muted">The book ID may be invalid.</p>
        <Link to="/items" className="button">Back to the list</Link>
      </section>
    );
  }

  return (
    <section className="details-card">
      <div className="details-icon" aria-hidden="true">📖</div>
      <p className="eyebrow">BOOK DETAILS</p>
      <h1>{item.name}</h1>
      <p className="category">{item.category}</p>
      <div className="details-list">
        <p><strong>Author:</strong> {item.author}</p>
        <p><strong>Publication year:</strong> {item.year}</p>
        <p><strong>Rating:</strong> {item.rating} / 5</p>
        <p><strong>Book ID:</strong> {item.id}</p>
      </div>
      <Link to="/items" className="button">← Back to the list</Link>
    </section>
  );
}
