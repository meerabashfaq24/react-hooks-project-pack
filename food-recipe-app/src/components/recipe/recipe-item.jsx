export default function RecipeItem({
  item,
  favorites,
  handleFavorite,
}) {
  const isFavorite = favorites?.some(
    (recipe) => recipe.id === item.id
  );

  return (
    <div className="recipe-item">
      <img src={item.image_url} alt={item.title} />

      <h3>{item.title}</h3>

      <p>{item.publisher}</p>

      <div className="recipe-buttons">
        <button onClick={() => handleFavorite(item)}>
          {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
        </button>

        <a
          href={item.source_url}
          target="_blank"
          rel="noreferrer"
        >
          View Recipe
        </a>
      </div>
    </div>
  );
}