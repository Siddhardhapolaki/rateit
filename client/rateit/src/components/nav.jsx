// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import "./styles/nav.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Store Ratings</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/signup">Signup</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/admin">Admin</Link></li>
        <li><Link to="/users">User</Link></li>
        <li><Link to="/owner">Store Owner</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
