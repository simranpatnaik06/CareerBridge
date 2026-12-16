
import { useState, useEffect } from "react";
import "./StudentHeader.css";

function StudentHeader({ breadcrumb }) {
  const [profileImage, setProfileImage] = useState(
    () => localStorage.getItem("careerbridgeProfileImage") || ""
  );

  useEffect(() => {
    const syncProfileImage = () => {
      setProfileImage(
        localStorage.getItem("careerbridgeProfileImage") || ""
      );
    };

    window.addEventListener("careerbridgeAvatarChanged", syncProfileImage);

    return () => {
      window.removeEventListener("careerbridgeAvatarChanged", syncProfileImage);
    };
  }, []);

  return (
    <header className="cb-topbar">
      <p className="cb-breadcrumb">{breadcrumb}</p>

      <div className="cb-top-actions">
        <div className="cb-top-user" title="Student profile">
          <div className="cb-avatar small">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Student profile"
                onError={() => setProfileImage("")}
              />
            ) : (
              "S"
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default StudentHeader;
