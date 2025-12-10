import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`sidebar-components ${isOpen ? "open" : ""}`}>
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        ☰
      </button>

      <nav className="sidebar-nav">
        <Link to="/" className="sidebar-link" onClick={() => setIsOpen(false)}>
          🏠 Home
        </Link>

        {userId && (
          <Link
            to={`/profile/${userId}`}
            className="sidebar-link"
            onClick={() => setIsOpen(false)}
          >
            👤 Profile
          </Link>
        )}

        <Link
          to="/create-post"
          className="sidebar-link"
          onClick={() => setIsOpen(false)}
        >
          ✏️ Create Post
        </Link>

        <Link
          to="/saved-posts"
          className="sidebar-link"
          onClick={() => setIsOpen(false)}
        >
          💾 Saved Posts
        </Link>
        <hr />
        {userId ? (
          <button className="sidebar-link logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        ) : (
          <>
            <Link
              to="/login"
              className="sidebar-link"
              onClick={() => setIsOpen(false)}
            >
              🔑 Login
            </Link>
            <Link
              to="/register"
              className="sidebar-link"
              onClick={() => setIsOpen(false)}
            >
              📝 Register
            </Link>
          </>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;