import RecipeList from "./recipe-list";

export default function Favorites({
  favorites,
  handleFavorite,
}) {
  return (
    <RecipeList
      recipes={favorites}
      handleFavorite={handleFavorite}
      favorites={favorites}
    />
  );
}