import RecipeItem from "./recipe-item";

export default function RecipeList({
  recipes,
  favorites,
  handleFavorite,
}) {
  if (!recipes || recipes.length === 0) {
    return <h2>No recipes found</h2>;
  }

  return (
    <div className="recipe-list">
      {recipes.map((item) => (
        <RecipeItem
          key={item.id}
          item={item}
          favorites={favorites}
          handleFavorite={handleFavorite}
        />
      ))}
    </div>
  );
}