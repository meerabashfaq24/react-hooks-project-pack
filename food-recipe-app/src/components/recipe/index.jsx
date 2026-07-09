import { useEffect, useState } from "react";
import "./styles.css";
import Search from "./search";
import RecipeList from "./recipe-list";
import Favorites from "./favorites";
import Navbar from "./navbar";

export default function Recipe() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState("home");

  useEffect(() => {
    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites")
    );

    if (storedFavorites) {
      setFavorites(storedFavorites);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  async function handleSubmit() {
    if (!search.trim()) return;

    try {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/search?q=${search}`
      );

      const data = await response.json();

      if (data.recipes) {
        setRecipes(data.recipes);
      }
    } catch (error) {
      console.log(error);
    }
  }

  function handleFavorite(recipe) {
    const exists = favorites.find((item) => item.id === recipe.id);

    if (exists) {
      setFavorites(
        favorites.filter((item) => item.id !== recipe.id)
      );
    } else {
      setFavorites([...favorites, recipe]);
    }
  }

  return (
    <div className="recipe-app">
      <Navbar
        page={page}
        setPage={setPage}
        favoritesCount={favorites.length}
      />

      {page === "home" && (
        <>
          <Search
            search={search}
            setSearch={setSearch}
            handleSubmit={handleSubmit}
          />

          <RecipeList
            recipes={recipes}
            favorites={favorites}
            handleFavorite={handleFavorite}
          />
        </>
      )}

      {page === "favorites" && (
        <Favorites
          favorites={favorites}
          handleFavorite={handleFavorite}
        />
      )}
    </div>
  );
}