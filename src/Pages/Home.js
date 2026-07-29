import { useOutletContext } from "react-router-dom";
import { useState } from "react";
import "./../Style/home.css";
import Carousel from "../Components/Carousel";
import Card from "../Components/Card";

const Home = () => {
  const { restaurantData, loading } = useOutletContext();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredRestaurants = restaurantData.filter((res) => {
    const name = res.info.name.toLowerCase();
    const cuisines = res.info.cuisines.join(" ").toLowerCase();
    const rating = Number(res.info.avgRating);

    const searchMatch = name.includes(search.toLowerCase());

    if (filter === "Top Rated") {
      return searchMatch && rating >= 4.5;
    }

    if (filter === "Pizza") {
      return searchMatch && cuisines.includes("pizza");
    }

    if (filter === "Burger") {
      return searchMatch && cuisines.includes("burger");
    }

    if (filter === "Bihar") {
      return (
        searchMatch &&
        (cuisines.includes("bihari") ||
          cuisines.includes("litti") ||
          cuisines.includes("sattu"))
      );
    }

    return searchMatch;
  });

  return (
    <div className="home">

      <div className="hero-banner">
        <h1>🍔 Welcome to FoodHub</h1>
        <p>Delicious food delivered to your doorstep in minutes.</p>
      </div>

      <Carousel />

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search Restaurant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setSearch("")}>Reset</button>
      </div>

      <div className="filter-buttons">
        <button onClick={() => setFilter("All")}>🍽 All</button>
        <button onClick={() => setFilter("Top Rated")}>⭐ Top Rated</button>
        <button onClick={() => setFilter("Pizza")}>🍕 Pizza</button>
        <button onClick={() => setFilter("Burger")}>🍔 Burger</button>
        <button onClick={() => setFilter("Bihar")}>🥘 Bihar</button>
      </div>

      <h2 className="section-title">
        🍽 Popular Restaurants
      </h2>

      <div className="home__card-container">
        {loading ? (
          <h2>Loading Restaurants...</h2>
        ) : (
          filteredRestaurants.map((res) => (
            <Card key={res.info.id} res={res} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;