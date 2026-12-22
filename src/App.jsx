import { useState } from "react";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favourites, setFavourites] = useState([]);
  const [showFavourites, setShowFavourites] = useState(false);

  const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id]
    );
  };

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || recipe.category === category;

    const matchesFavourite =
      !showFavourites || favourites.includes(recipe.id);

    return matchesSearch && matchesCategory && matchesFavourite;
  });

  return (
    <div className="app">
      <Header />

      <main className="recipe-container">
        <h2>Explore Our Recipes</h2>

        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        <div className="filter-buttons">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          className="favourite-filter"
          onClick={() => setShowFavourites(!showFavourites)}
        >
          {showFavourites
            ? "Show All Recipes"
            : "❤️ Show Favourites Only"}
        </button>

        <div className="recipe-grid">
          {visibleRecipes.length > 0 ? (
            visibleRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavourite={favourites.includes(recipe.id)}
                onToggleFavourite={toggleFavourite}
              />
            ))
          ) : (
            <p>No recipes found!</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;