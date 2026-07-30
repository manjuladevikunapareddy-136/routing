import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">

      <Link
        to="/"
        className="logo"
      >
        🍕 PIZZA HUNT
      </Link>

      {/* Navigation Links */}
      <ul className="nav-links">

        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/Features">
            Features
          </Link>
        </li>

        <li>
          <Link to="/Pizzas">
            Pizzas
          </Link>
        </li>

        <li>
          <Link to="/Offers">
            Offers
          </Link>
        </li>

        <li>
          <Link to="/About">
            About
          </Link>
        </li>

      </ul>

      {/* Cart at end */}
      <Link
        to="/cart"
        className="cart-link"
      >
        🛒 Cart ({cartCount})
      </Link>

    </nav>
  );
}

export default Navbar;