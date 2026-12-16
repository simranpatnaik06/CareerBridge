
import { useRef, useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import Footer from "../components/Footer";
import "./AdminProfile.css";

const defaultProfile = {
  name: localStorage.getItem("careerbridgeAdminName") || "Admin",
  email: localStorage.getItem("careerbridgeAdminEmail") || "admin@careerbridge.com",
  phone: localStorage.getItem("careerbridgeAdminPhone") || "",
  location: localStorage.getItem("careerbridgeAdminLocation") || "",
  department: localStorage.getItem("careerbridgeAdminDepartment") || "Administration",
  designation: localStorage.getItem("careerbridgeAdminDesignation") || "Platform Administrator",
};

function AdminProfile() {
  const [profile, setProfile] = useState(defaultProfile);

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("careerbridgeAdminImage") || ""
  );

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const imageInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfileImage(reader.result);
      setSaved(false);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const cleanedProfile = {
      ...profile,
      name: profile.name.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
      location: profile.location.trim(),
      department: profile.department.trim(),
      designation: profile.designation.trim(),
    };

    if (!cleanedProfile.name || !cleanedProfile.email) {
      alert("Name and email are required.");
      return;
    }

    setProfile(cleanedProfile);

    localStorage.setItem("careerbridgeAdminName", cleanedProfile.name);
    localStorage.setItem("careerbridgeAdminEmail", cleanedProfile.email);
    localStorage.setItem("careerbridgeAdminPhone", cleanedProfile.phone);
    localStorage.setItem("careerbridgeAdminLocation", cleanedProfile.location);
    localStorage.setItem("careerbridgeAdminDepartment", cleanedProfile.department);
    localStorage.setItem("careerbridgeAdminDesignation", cleanedProfile.designation);

    if (profileImage) {
      localStorage.setItem("careerbridgeAdminImage", profileImage);
    } else {
      localStorage.removeItem("careerbridgeAdminImage");
    }

    window.dispatchEvent(new Event("careerbridgeAdminChanged"));

    setEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setProfile(defaultProfile);
    setProfileImage(
      localStorage.getItem("careerbridgeAdminImage") || ""
    );
    setEditing(false);
    setSaved(false);
  };

  const handleRemoveImage = () => {
    setProfileImage("");
    setSaved(false);
    localStorage.removeItem("careerbridgeAdminImage");
    window.dispatchEvent(new Event("careerbridgeAdminChanged"));
  };

  return (
    <div className="admin-profile-page">

      <AdminSidebar />

      <main className="admin-profile-workspace">

        {/* TOP HEADER */}
        <header className="admin-profile-topbar">
          <div>
            <p className="admin-profile-breadcrumb">
              Admin <span>/</span> My Profile
            </p>
            <h2>My Profile</h2>
          </div>

          <div className="admin-profile-top-right">
            <div className="admin-profile-top-avatar">
              {profileImage ? (
                <img src={profileImage} alt="Admin" />
              ) : (
                profile.name.charAt(0).toUpperCase()
              )}
            </div>
          </div>
        </header>

        <div className="admin-profile-content">

          {/* INTRODUCTION */}
          <section className="admin-profile-intro">
            <div>
              <span className="admin-profile-eyebrow">
                YOUR SPACE · YOUR IDENTITY
              </span>
              <h1>Make yourself <span>at home.</span></h1>
              <p>
                Manage your administrator identity and keep your
                account information up to date.
              </p>
            </div>

            <div className="admin-profile-intro-art">
              <div className="admin-art-circle admin-art-circle-one"></div>
              <div className="admin-art-circle admin-art-circle-two"></div>
              <div className="admin-art-star">✳</div>
              <div className="admin-art-label">ADMIN<br />SPACE</div>
            </div>
          </section>

          {/* PROFILE HERO */}
          <section className="admin-profile-hero">

            <div className="admin-profile-hero-decoration">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="admin-profile-hero-main">

              <div className="admin-profile-picture-area">

                <div className="admin-profile-picture">
                  {profileImage ? (
                    <img src={profileImage} alt="Admin profile" />
                  ) : (
                    <span>
                      {profile.name.charAt(0).toUpperCase()}
                    </span>
                  )}

                  <button
                    type="button"
                    className="admin-picture-edit"
                    onClick={() => imageInputRef.current?.click()}
                    title="Change profile picture"
                  >
                    <span>✎</span>
                  </button>
                </div>

                <input
                  type="file"
                  accept="image/*"
                  ref={imageInputRef}
                  onChange={handleImageChange}
                  hidden
                />

                {profileImage && (
                  <button
                    type="button"
                    className="admin-picture-remove"
                    onClick={handleRemoveImage}
                  >
                    Remove photo
                  </button>
                )}
              </div>

              <div className="admin-profile-identity">
                <div className="admin-profile-name-row">
                  <h2>{profile.name || "Admin Name"}</h2>
                  <span className="admin-role-badge">
                    <span>✦</span> Administrator
                  </span>
                </div>

                <p className="admin-profile-designation">
                  {profile.designation}
                </p>

                <p className="admin-profile-email">
                  {profile.email}
                </p>

                <div className="admin-profile-tags">
                  <span>✦ CareerBridge Team</span>
                  <span>⌖ {profile.location || "Location not added"}</span>
                </div>
              </div>

              <button
                type="button"
                className="admin-edit-profile-btn"
                onClick={() => {
                  setEditing(true);
                  setSaved(false);
                }}
              >
                <span>✎</span> Edit Profile
              </button>

            </div>

            <div className="admin-profile-hero-bottom">
              <span>YOUR ADMINISTRATOR ACCOUNT</span>
              <span>CAREERBRIDGE <b>✳</b></span>
            </div>

          </section>

          {/* PROFILE DETAILS */}
          <section className="admin-profile-details-section">

            <div className="admin-section-heading">
              <div>
                <span className="admin-profile-eyebrow">THE DETAILS</span>
                <h2>About your account</h2>
                <p>A little information about the person behind the platform.</p>
              </div>

              <span className="admin-section-number">01 / 02</span>
            </div>

            <form onSubmit={handleSave}>

              <div className="admin-profile-details-grid">

                <div className="admin-profile-info-card admin-info-lavender">
                  <span className="admin-info-icon">♙</span>
                  <label>FULL NAME</label>
                  {editing ? (
                    <input
                      name="name"
                      value={profile.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  ) : (
                    <strong>{profile.name || "Not provided"}</strong>
                  )}
                  <small>Your administrator identity</small>
                </div>

                <div className="admin-profile-info-card admin-info-peach">
                  <span className="admin-info-icon">✉</span>
                  <label>EMAIL ADDRESS</label>
                  {editing ? (
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      required
                    />
                  ) : (
                    <strong>{profile.email || "Not provided"}</strong>
                  )}
                  <small>Your primary contact address</small>
                </div>

                <div className="admin-profile-info-card admin-info-blue">
                  <span className="admin-info-icon">☎</span>
                  <label>PHONE NUMBER</label>
                  {editing ? (
                    <input
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  ) : (
                    <strong>{profile.phone || "Not added yet"}</strong>
                  )}
                  <small>Contact information</small>
                </div>

                <div className="admin-profile-info-card admin-info-yellow">
                  <span className="admin-info-icon">⌖</span>
                  <label>LOCATION</label>
                  {editing ? (
                    <input
                      name="location"
                      value={profile.location}
                      onChange={handleChange}
                      placeholder="City, State"
                    />
                  ) : (
                    <strong>{profile.location || "Not added yet"}</strong>
                  )}
                  <small>Your current location</small>
                </div>

              </div>

              {/* PROFESSIONAL DETAILS */}
              <div className="admin-professional-card">

                <div className="admin-professional-heading">
                  <div>
                    <span className="admin-profile-eyebrow">
                      YOUR ROLE
                    </span>
                    <h3>Professional details</h3>
                  </div>
                  <span className="admin-professional-symbol">✳</span>
                </div>

                <div className="admin-professional-fields">

                  <div>
                    <label>DESIGNATION</label>
                    {editing ? (
                      <input
                        name="designation"
                        value={profile.designation}
                        onChange={handleChange}
                        placeholder="Your designation"
                      />
                    ) : (
                      <strong>{profile.designation}</strong>
                    )}
                  </div>

                  <div>
                    <label>DEPARTMENT</label>
                    {editing ? (
                      <input
                        name="department"
                        value={profile.department}
                        onChange={handleChange}
                        placeholder="Your department"
                      />
                    ) : (
                      <strong>{profile.department}</strong>
                    )}
                  </div>

                  <div>
                    <label>ACCOUNT ROLE</label>
                    <strong>Administrator</strong>
                  </div>

                </div>

              </div>

              {editing && (
                <div className="admin-profile-form-actions">
                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="admin-save-btn"
                  >
                    Save Changes <span>→</span>
                  </button>
                </div>
              )}

              {saved && (
                <p className="admin-profile-success">
                  ✓ Your profile has been updated successfully!
                </p>
              )}

            </form>

          </section>

          {/* ACCOUNT NOTE */}
          <section className="admin-profile-note">
            <div className="admin-note-icon">✦</div>
            <div>
              <h3>Behind every opportunity is a person.</h3>
              <p>
                Keep your profile updated so your CareerBridge
                administrator account always reflects the right information.
              </p>
            </div>
          </section>

        </div>

        <Footer />

      </main>
    </div>
  );
}

export default AdminProfile;
