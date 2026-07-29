import { FavoriteContext } from "../Context/FavoriteContext";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

const Card = ({ res }) => {
  const { addToCart } = useContext(CartContext);
  const { addFavorite } = useContext(FavoriteContext);
  const navigate = useNavigate();

  const imagePath = res.info.cloudinaryImageId.startsWith("bihar")
    ? `/images/${res.info.cloudinaryImageId}.jpeg`
    : `/images/${res.info.cloudinaryImageId}.avif`;

  return (
    <div
      className="card"
      onClick={() => navigate(`/restaurant/${res.info.id}`)}
    >
      <img
        className="card-img"
        src={imagePath}
        alt={res.info.name}
      />

      <div className="card__details">
        <h3>{res.info.name}</h3>

        <p>{res.info.cuisines.join(", ")}</p>

        <h4>{res.info.costForTwo}</h4>

        <div className="card__info">
          <span>⭐ {res.info.avgRating}</span>
          <span>🚚 25-30 min</span>
        </div>

        <div className="card-buttons">
          <button
            className="fav-btn"
            onClick={(e) => {
              e.stopPropagation();
              addFavorite(res);
              alert("Added to Favourite ❤️");
            }}
          >
            ❤️ Favourite
          </button>

          <button
            className="order-btn"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(res);
              alert("Item added to cart ✅");
            }}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;