import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import "./../Style/cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const subtotal = cart.reduce((sum, item) => {
    const price =
      Number(item.info.costForTwo?.replace(/[^\d]/g, "")) || 0;
    return sum + price;
  }, 0);

  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryCharge + gst;

  return (
    <div className="cart">
      <h1>🛒 My Cart</h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty 😔</h2>
      ) : (
        <>
          {cart.map((item) => (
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
                  onClick={() => removeFromCart(item.info.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bill-box">
            <h2>Bill Details</h2>

            <p>Subtotal : ₹{subtotal}</p>

            <p>Delivery : ₹{deliveryCharge}</p>

            <p>GST (5%) : ₹{gst}</p>

            <hr />

            <h2>Total : ₹{total}</h2>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;