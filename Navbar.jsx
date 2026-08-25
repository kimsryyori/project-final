import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          ☕ Cafe Shop
        </Link>

        {/* Navigation */}
        <div className="navbar-menu">

          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/menu" className="nav-link">
            Menu
          </Link>

          <Link to="/cart" className="nav-link">
            🛒 Cart
          </Link>

          {user ? (
            <>
              <Link to="/orders" className="nav-link">
                📦 Orders
              </Link>

              {/* Admin Link */}
              {user.role === "admin" && (
                <Link to="/admin" className="nav-link admin-link">
                  ⚙️ Admin
                </Link>
              )}

              {/* User */}
              <span className="user-name">
                👤 {user.name || user.email}
              </span>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="logout-btn"
              >
                Logout 🚪
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login 🔐
              </Link>

              <Link to="/register" className="nav-link">
                Register 📝
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;