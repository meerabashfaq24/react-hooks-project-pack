export default function Search({
  search,
  setSearch,
  handleSubmit,
}) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSubmit}>Search</button>
    </div>
  );
}