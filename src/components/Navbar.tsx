import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">My Blog</div>
        <div className="navbar-links">
          <NavLink
            to="/"
            className={(navData: { isActive: boolean }) =>
              `navbar-link ${navData.isActive ? "navbar-link-active" : ""}`
            }
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/create"
            className={(navData: { isActive: boolean }) =>
              `navbar-link ${navData.isActive ? "navbar-link-active" : ""}`
            }
          >
            Viết bài
          </NavLink>
        </div>
      </div>
    </nav>
  );
}