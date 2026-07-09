export default function Navbar({
  page,
  setPage,
  favoritesCount,
}) {
  return (
    <nav className="navbar">
      <h2>🍽️ Food Recipe App</h2>

      <div className="nav-buttons">
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          Home
        </button>

        <button
          className={page === "favorites" ? "active" : ""}
          onClick={() => setPage("favorites")}
        >
          Favorites ({favoritesCount})
        </button>
      </div>
    </nav>
  );
}