
import "./Sidebar.css";
import logo from "../../assets/illustrations/logo.png";

function Sidebar({ activePage = "Dashboard", applicationCount = 0 }) {
  const navigation = [
    { label: "Dashboard", icon: "⌂", href: "/dashboard" },
    { label: "Opportunities", icon: "⌕", href: "/opportunities" },
    { label: "My Profile", icon: "◉", href: "#profile" },
    { label: "My Progress", icon: "↗", href: "#progress" },
    { label: "Applications", icon: "▤", href: "/applications" },    { label: "Saved", icon: "♡", href: "#saved" },
  ];

  return (
    <aside className="cb-sidebar">
      <div className="cb-brand">
  <img src={logo} alt="CareerBridge logo" className="cb-brand-logo" />
  <span>CareerBridge</span>
</div>

      <div className="cb-sidebar-profile">
  <img
    src="/profile.jpg"
    alt="Student profile"
    className="cb-avatar"
  />

  <div className="cb-profile-info">
    <p className="cb-profile-greeting">Hello,</p>
    <strong>Y/N</strong>
  </div>
</div>

      <p className="cb-nav-label">WORKSPACE</p>

      <nav className="cb-navigation">
        {navigation.map((item) => (
          <a
            key={item.label}
            className={`cb-nav-item ${
              activePage === item.label ? "active" : ""
            }`}
            href={item.href}
          >
            <span>{item.icon}</span>
            {item.label}

            {item.label === "Applications" && (
              <span className="cb-nav-count">{applicationCount}</span>
            )}
          </a>
        ))}
      </nav>

      <div className="cb-sidebar-bottom">
        <a className="cb-nav-item cb-logout" href="/">
          <span>↪</span> Log out
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
