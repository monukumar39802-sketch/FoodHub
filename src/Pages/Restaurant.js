import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import "./../Style/restaurant.css";

const Restaurant = () => {
  const { id } = useParams();
  const { restaurantData } = useOutletContext();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const restaurant = restaurantData.find(
    (item) => item.info.id.toString() === id
  );

  if (!restaurant) {
    return <h2 style={{ textAlign: "center" }}>Restaurant Not Found</h2>;
  }

  const imagePath = restaurant.info.cloudinaryImageId.startsWith("bihar")
    ? `/images/${restaurant.info.cloudinaryImageId}.jpeg`
    : `/images/${restaurant.info.cloudinaryImageId}.avif`;

  const menu = [
    { id: 1, name: "Special Thali", price: "₹249" },
    { id: 2, name: "Paneer Butter Masala", price: "₹220" },
    { id: 3, name: "Veg Biryani", price: "₹199" },
    { id: 4, name: "Chicken Biryani", price: "₹299" },
    { id: 5, name: "Cold Drink", price: "₹50" },
    { id: 6, name: "Ice Cream", price: "₹99" },
  ];

  return (
    <div className="restaurant-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <img
  className="restaurant-image small-image"
  src={imagePath}
  alt={restaurant.info.name}
/>

      <h1>{restaurant.info.name}</h1>

      <h3>⭐ {restaurant.info.avgRating}</h3>

      <p>{restaurant.info.cuisines.join(", ")}</p>

      <h2>{restaurant.info.costForTwo}</h2>

      <h3>🚚 Delivery in 25-30 mins</h3>

      <button
        className="order-btn"
        onClick={() => {
          addToCart(restaurant);
          alert("Restaurant added to cart ✅");
        }}
      >
        Order Now
      </button>

      <h2 style={{ marginTop: "40px" }}>🍽 Our Menu</h2>

      <div className="menu-list">
        {menu.map((item) => (
          <div className="menu-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                addToCart({
                  info: {
                    id: `${restaurant.info.id}-${item.id}`,
                    name: item.name,
                    costForTwo: item.price,
                    cloudinaryImageId:
                      restaurant.info.cloudinaryImageId,
                    cuisines: restaurant.info.cuisines,
                    avgRating: restaurant.info.avgRating,
                  },
                });

                alert(`${item.name} added to cart ✅`);
              }}
            >
              Add +
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Restaurant;