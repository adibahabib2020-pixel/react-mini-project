import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">A LITTLE SPACE FOR BIG STORIES</p>
      <h1>Welcome to My Collection</h1>
      <p className="hero-text">
        Explore a hand-picked collection of books, search for a title,
        and open any book to learn more about it.
      </p>
      <div className="home-stat">
        <span className="stat-number">{items.length}</span>
        <span>books in the collection</span>
      </div>
      <Link to="/items" className="button">Explore the books</Link>
    </section>
  );
}
