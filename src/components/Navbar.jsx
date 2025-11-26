import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar-container sticky-nav">
      {/* Left Logo */}
      <div className="navbar-left">
        <h2 className="navbar-logo">HealthTracker</h2>
      </div>

      {/* Right Links */}
      <ul className="navbar-right">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/health-stats">Health Stats</Link></li>
        <li><Link to="/water">Water</Link></li>
        <li><Link to="/sleep">Sleep</Link></li>
        <li><Link to="/heart-rate">Heart Rate</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/login" className="logout-btn">Logout</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
