import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  const [searchText, setSearchText] = useState("");

  // Search by book name, category, or author.
  const filteredItems = items.filter((item) => {
    const searchableText =
      `${item.name} ${item.category} ${item.author}`.toLowerCase();
    return searchableText.includes(searchText.toLowerCase().trim());
  });

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">BROWSE THE LIBRARY</p>
        <h1>My Books</h1>
        <p className="muted">Search by title, category, or author.</p>
      </div>

      <label className="search-label" htmlFor="book-search">Search books</label>
      <input
        id="book-search"
        className="search-input"
        type="search"
        placeholder="Type a book name or author..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <p className="count-line">
        Showing {filteredItems.length} of {items.length} books
      </p>

      {filteredItems.length > 0 ? (
        <div className="item-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-message">
          <h2>Nothing found</h2>
          <p>Try another book title, category, or author.</p>
        </div>
      )}
    </section>
  );
}
