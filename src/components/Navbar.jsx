import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  // Login page-la navbar show panna vendam
  if (location.pathname === "/" || location.pathname === "/login") {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="logo">
        🩸 Blood<span>Bank</span>
      </div>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/donate">Donate</Link>
        <Link to="/find-blood">Find Blood</Link>
        <Link to="/request-blood">Request Blood</Link>
        <Link to="/hospitals">Hospitals</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link to="/login" className="logout-btn">
        Logout
      </Link>
    </nav>
  );
}

export default Navbar;