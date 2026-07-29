import { useContext } from "react";
import { FavoriteContext } from "../Context/FavoriteContext";

const Favorite = () => {
  const { favorites, removeFavorite } = useContext(FavoriteContext);

  return (
    <div className="cart">
      <h1>❤️ My Favourite Restaurants</h1>

      {favorites.length === 0 ? (
        <h2>No Favourite Restaurants</h2>
      ) : (
        favorites.map((item) => (
          <div className="cart-item" key={item.info.id}>
            <img
              src={
                item.info.cloudinaryImageId.startsWith("bihar")
                  ? `/images/${item.info.cloudinaryImageId}.jpeg`
                  : `/images/${item.info.cloudinaryImageId}.avif`
              }
              alt={item.info.name}
            />

            <div>
              <h3>{item.info.name}</h3>
              <p>{item.info.costForTwo}</p>

              <button
                onClick={() => removeFavorite(item.info.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Favorite;