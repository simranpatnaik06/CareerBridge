
import { useState } from "react";
import {
  House,
  UserRound,
  ChartNoAxesCombined,
  FileCheck,
  Bookmark,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  Image as ImageIcon,
} from "lucide-react";

import "./DashboardSidebar.css";

function DashboardSidebar({ activePage = "Dashboard", onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);

  const links = [
    { name: "Dashboard", icon: House },
    { name: "My Profile", icon: UserRound },
    { name: "My Progress", icon: ChartNoAxesCombined },
    { name: "My Applications", icon: FileCheck },
    { name: "Saved Opportunities", icon: Bookmark },
  ];

  return (
    <aside className={`dashboard-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-brand">
        <div className="sidebar-logo-placeholder">
          <ImageIcon size={23} />
        </div>

        {!collapsed && (
          <div className="sidebar-brand-name">
            <h2>CareerBridge</h2>
            <span>STUDENT SPACE</span>
          </div>
        )}

        <button
          className="sidebar-collapse"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </button>
      </div>

     <div className="sidebar-profile">
  <img
    src="/profile.jpg"
    alt="Student profile"
    className="sidebar-avatar"
  />

  {!collapsed && (
    <div className="sidebar-greeting">
      <h3>Hello,</h3>
      <strong>Y/N</strong>
    </div>
  )}
</div>

      <div className="sidebar-divider" />

      <nav className="sidebar-links">
        <span className="sidebar-label">
          {!collapsed && "YOUR SPACE"}
        </span>

        {links.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`sidebar-link ${
                activePage === item.name ? "active" : ""
              }`}
              title={collapsed ? item.name : ""}
              onClick={() => onNavigate?.(item.name)}
            >
              <Icon size={20} strokeWidth={1.8} />
              {!collapsed && <span>{item.name}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-divider" />
        <button className="sidebar-link logout-link">
          <LogOut size={20} />
          {!collapsed && <span>Log out</span>}
        </button>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
