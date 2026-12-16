
import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";import "./AdminSidebar.css";
import logo from "../../assets/illustrations/logo.png";

function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
const isAddingOpportunity =
  location.pathname === "/admin/opportunities" &&
  new URLSearchParams(location.search).get("action") === "add";

  const [adminName, setAdminName] = useState(
    () => localStorage.getItem("careerbridgeAdminName") || "Admin"
  );

  const [profileImage, setProfileImage] = useState(
    () => localStorage.getItem("careerbridgeAdminImage") || ""
  );

  useEffect(() => {
    const syncAdminDetails = () => {
      setAdminName(
        localStorage.getItem("careerbridgeAdminName") || "Admin"
      );

      setProfileImage(
        localStorage.getItem("careerbridgeAdminImage") || ""
      );
    };

    window.addEventListener("careerbridgeAdminChanged", syncAdminDetails);

    return () => {
      window.removeEventListener(
        "careerbridgeAdminChanged",
        syncAdminDetails
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("careerbridgeUserRole");
    navigate("/login");
  };

  const navigationItems = [
  {
    name: "Overview",
    path: "/admin",
    icon: "▦",
    end: true,
  },
  {
    name: "My Profile",
    path: "/admin/profile",
    icon: "♙",
  },
 {
  name: "Manage Opportunities",
  path: "/admin/opportunities",
  icon: "▣",
  end: true,
},
{
  name: "Add Opportunity",
  path: "/admin/opportunities?action=add",
  icon: "＋",
  end: true,
},
  ];

  return (
    <aside className="admin-sidebar">

      {/* LOGO */}
      <div className="admin-sidebar-brand">
        <img src={logo} alt="CareerBridge Logo" />
        <span>CareerBridge</span>
      </div>

      {/* ADMIN PROFILE */}
      <div className="admin-sidebar-profile">

        <div className="admin-sidebar-avatar">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Admin Profile"
              onError={() => setProfileImage("")}
            />
          ) : (
            adminName.charAt(0).toUpperCase()
          )}
        </div>

        <div className="admin-sidebar-user-info">
          <p>Hello,</p>
          <strong>{adminName}</strong>
          <span>Administrator</span>
        </div>

      </div>

          {/* NAVIGATION */}
      <div className="admin-sidebar-menu">

        <p className="admin-sidebar-label">MAIN MENU</p>

        {navigationItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.end}
            className={({ isActive }) => {
              let active = isActive;

              if (item.name === "Manage Opportunities") {
                active =
                  location.pathname === "/admin/opportunities" &&
                  !isAddingOpportunity;
              }

              if (item.name === "Add Opportunity") {
                active = isAddingOpportunity;
              }

              return `admin-sidebar-link ${active ? "active" : ""}`;
            }}
          >
            <span className="admin-sidebar-icon">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </NavLink>
        ))}

      </div>

      {/* LOGOUT */}
      <div className="admin-sidebar-bottom">
        <button
          className="admin-sidebar-logout"
          onClick={handleLogout}
        >
          <span className="admin-sidebar-icon">↪</span>
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default AdminSidebar;