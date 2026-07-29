import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <NavLink to="/">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3595/3595455.png"
            alt="FoodHub Logo"
          />
          <span>FoodHub</span>
        </NavLink>
      </div>

      <nav>
        <ul>
          <li>
            <NavLink to="/">🏠 Home</NavLink>
          </li>

          <li>
            <NavLink to="/search">🔍 Search</NavLink>
          </li>

          <li>
            <NavLink to="/favorite">❤️ Favorite</NavLink>
          </li>

          <li>
            <NavLink to="/cart">🛒 Cart</NavLink>
          </li>

          <li>
            <NavLink to="/help">📞 Help</NavLink>
          </li>

          <li>
            <NavLink to="/login" className="login-btn">
              👤 Login
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;