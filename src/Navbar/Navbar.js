import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar1">
      <h2 className="brand">Fresh Coconut 🥥</h2>

      <ul className="nav-menu">
        <li>
          <Link to="/" className="nav-btn">CoconutStore</Link>
        </li>
        <li>
          <Link to="/home" className="nav-btn">Home</Link>
        </li>
        <li>
          <Link to="/about" className="nav-btn">About</Link>
        </li>
        <li>
          <Link to="/contact" className="nav-btn">Contact</Link>
        </li>
        <li>
          <Link to="/company" className="nav-btn">Company</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

