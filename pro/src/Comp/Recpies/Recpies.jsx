import "./Recpies.css";
import { useState, useEffect } from "react";

const Recipes = () => {
  const [data, setData] = useState([]);
  const [cuisines, setCuisines] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipes() {
      try {
        setLoading(true);

        let res = await fetch("https://dummyjson.com/recipes");
        let result = await res.json();

        setData(result.recipes);
        setFilterData(result.recipes);

        // Extract unique cuisines
        setCuisines([
          ...new Set(result.recipes.map((item) => item.cuisine)),
        ]);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching recipes:", error);
        setLoading(false);
      }
    }

    fetchRecipes();
  }, []);

  function filterCuisineHandler(cuisine) {
    if (cuisine === "All") {
      setFilterData(data);
    } else {
      let filtered = data.filter(
        (item) => item.cuisine === cuisine
      );
      setFilterData(filtered);
    }
  }

  return (
    <div className="recipes-container">
      <div className="categories">
        <button
          onClick={() => filterCuisineHandler("All")}
          className="cat-btn"
        >
          All
        </button>

        {cuisines.map((c) => (
          <button
            key={c}
            onClick={() => filterCuisineHandler(c)}
            className="cat-btn"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="cards">
        {loading ? (
          <h2>Loading...</h2>
        ) : filterData.length === 0 ? (
          <h2>Recipes Not Found</h2>
        ) : (
          filterData.map((recipe) => (
            <div className="card" key={recipe.id}>
              <img src={recipe.image} alt={recipe.name} />
              <h3>{recipe.name}</h3>
              <p>Cuisine: {recipe.cuisine}</p>
              <p>⭐ Rating: {recipe.rating}</p>
              <p>Difficulty: {recipe.difficulty}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Recipes;