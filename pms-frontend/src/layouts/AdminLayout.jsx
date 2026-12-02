import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./AdminLayout.css";

function AdminLayout() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const username = user.username || user.email || "Admin";
  const role = user.role || "Admin";
  const avatarText = username.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <header className="admin-header">
          <div className="admin-brand">
            <span>HOTEL MANAGEMENT SYSTEM</span>
            <h2>GRAND HOTEL PMS</h2>
          </div>

          <div className="admin-user-wrapper">
            <button
              type="button"
              className="admin-user"
              onClick={() => setShowMenu((current) => !current)}
              aria-expanded={showMenu}
            >
              <div className="admin-avatar">{avatarText}</div>

              <div className="admin-user-info">
                <strong>{username}</strong>
                <span>{role}</span>
              </div>

              <span className="admin-user-arrow">{showMenu ? "▲" : "▼"}</span>
            </button>

            {showMenu && (
              <>
                <button
                  type="button"
                  className="admin-menu-overlay"
                  aria-label="Đóng menu tài khoản"
                  onClick={() => setShowMenu(false)}
                />

                <div className="admin-user-menu">
                  <button
                    type="button"
                    onClick={() => {
                      setShowMenu(false);
                      navigate("/profile");
                    }}
                  >
                    <span>♙</span>
                    Hồ sơ cá nhân
                  </button>

                  <div className="admin-menu-divider" />

                  <button
                    type="button"
                    className="admin-menu-logout"
                    onClick={handleLogout}
                  >
                    <span>↪</span>
                    Đăng xuất
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
