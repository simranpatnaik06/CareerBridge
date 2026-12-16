
import { useState, useRef, useEffect } from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import logo from "../../assets/illustrations/logo.png";

function Sidebar({ activePage = "Dashboard", applicationCount = 0 }) {
  const currentEmail = localStorage.getItem("careerbridgeCurrentUserEmail") || "";

  // Each account gets a separate profile-picture key
  const avatarKey = currentEmail
    ? `careerbridgeProfileImage_${currentEmail.toLowerCase()}`
    : null;

  const [avatar, setAvatar] = useState(
    () => (avatarKey && localStorage.getItem(avatarKey)) || "/profile.jpg"
  );

  const [studentName, setStudentName] = useState(
    () => localStorage.getItem("careerbridgeStudentName") || "Student"
  );

  const avatarInput = useRef(null);

  useEffect(() => {
    const syncAvatar = () => {
      const email = localStorage.getItem("careerbridgeCurrentUserEmail") || "";
      const key = email
        ? `careerbridgeProfileImage_${email.toLowerCase()}`
        : null;

      setAvatar(
        (key && localStorage.getItem(key)) || "/profile.jpg"
      );
    };

    const syncName = () => {
      setStudentName(
        localStorage.getItem("careerbridgeStudentName") || "Student"
      );
    };

    window.addEventListener("careerbridgeAvatarChanged", syncAvatar);
    window.addEventListener("careerbridgeNameChanged", syncName);
    window.addEventListener("storage", syncAvatar);

    return () => {
      window.removeEventListener("careerbridgeAvatarChanged", syncAvatar);
      window.removeEventListener("careerbridgeNameChanged", syncName);
      window.removeEventListener("storage", syncAvatar);
    };
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!avatarKey) {
      alert("Please log in before changing your profile picture.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please choose an image smaller than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        localStorage.setItem(avatarKey, reader.result);
        setAvatar(reader.result);
        window.dispatchEvent(new Event("careerbridgeAvatarChanged"));
      } catch (error) {
        alert("Unable to save this image. Please choose a smaller image.");
      }
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const removeAvatar = () => {
    if (avatarKey) {
      localStorage.removeItem(avatarKey);
    }

    setAvatar("/profile.jpg");
    window.dispatchEvent(new Event("careerbridgeAvatarChanged"));
  };

  const handleLogout = () => {
    localStorage.removeItem("careerbridgeToken");
    localStorage.removeItem("careerbridgeRole");
    localStorage.removeItem("careerbridgeStudentName");
    localStorage.removeItem("careerbridgeCurrentUserEmail");

    sessionStorage.removeItem("careerbridgeToken");

    window.dispatchEvent(new Event("careerbridgeNameChanged"));
    window.dispatchEvent(new Event("careerbridgeAvatarChanged"));
  };

  const navigation = [
    { label: "Dashboard", icon: "⌂", href: "/dashboard" },
    { label: "Opportunities", icon: "⌕", href: "/opportunities" },
    { label: "My Profile", icon: "◉", href: "/profile" },
    { label: "My Progress", icon: "↗", href: "#progress" },
    { label: "Applications", icon: "▤", href: "/applications" },
    { label: "Saved", icon: "♡", href: "#saved" },
  ];

  return (
    <aside className="cb-sidebar">
      <div className="cb-brand">
        <img src={logo} alt="CareerBridge logo" className="cb-brand-logo" />
        <span>CareerBridge</span>
      </div>

      <div className="cb-sidebar-profile">
        <div className="cb-avatar-wrapper">
          <img
            src={avatar}
            alt="Student profile"
            className="cb-avatar"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/profile.jpg";
            }}
          />

          <input
            type="file"
            accept="image/*"
            ref={avatarInput}
            onChange={handleAvatarChange}
            hidden
          />

          <button
            type="button"
            className="cb-avatar-upload"
            onClick={() => avatarInput.current.click()}
            title="Change profile picture"
            aria-label="Change profile picture"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
          </button>
        </div>

        <div className="cb-profile-info">
          <p className="cb-profile-greeting">Hello,</p>
          <strong>{studentName}</strong>
        </div>

        {avatar !== "/profile.jpg" && (
          <button
            type="button"
            className="cb-avatar-remove"
            onClick={removeAvatar}
          >
            Remove profile picture
          </button>
        )}
      </div>

      <p className="cb-nav-label">WORKSPACE</p>

      <nav className="cb-navigation">
        {navigation.map((item) => (
          <Link
            key={item.label}
            className={`cb-nav-item ${
              activePage === item.label ? "active" : ""
            }`}
            to={item.href}
          >
            <span>{item.icon}</span>
            {item.label}

            {item.label === "Applications" && (
              <span className="cb-nav-count">{applicationCount}</span>
            )}
          </Link>
        ))}
      </nav>

      <div className="cb-sidebar-bottom">
        <a className="cb-nav-item cb-logout" href="/" onClick={handleLogout}>
          <span>↪</span> Log out
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
