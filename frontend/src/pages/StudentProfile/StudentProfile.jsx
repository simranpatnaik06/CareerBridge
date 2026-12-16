
import { useState, useRef, useEffect } from "react";
import Sidebar from "../../components/dashboard/Sidebar";
import StudentHeader from "../../components/dashboard/StudentHeader";
import Footer from "../../components/Footer";
import "./StudentProfile.css";
import profileGirl from "../../assets/illustrations/profile-girl.png";

const inputStyle = {
  width: "100%",
  padding: "9px 11px",
  border: "1px solid #d5d0e7",
  borderRadius: "8px",
  background: "#fffdf9",
  color: "#292b4f",
  font: "inherit",
  marginTop: "5px",
  outline: "none",
};

const editButtonStyle = {
  border: "1px solid #d5d0e7",
  background: "#fffdf9",
  color: "#292b4f",
  borderRadius: "20px",
  padding: "7px 13px",
  cursor: "pointer",
  font: "inherit",
  fontSize: "13px",
};

const smallButtonStyle = {
  border: "none",
  background: "#f5f2ff",
  color: "#292b4f",
  borderRadius: "7px",
  padding: "6px 10px",
  cursor: "pointer",
  font: "inherit",
  fontSize: "12px",
};

function StudentProfile() {
  const [editing, setEditing] = useState(false);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  // PROFILE PICTURE
  const [profileImage, setProfileImage] = useState(profileGirl);
  const [profileImageData, setProfileImageData] = useState(null);
  const profileImageInput = useRef(null);

  const handleProfileImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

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
      setProfileImage(reader.result);
      setProfileImageData(reader.result);
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const removeProfileImage = () => {
    setProfileImage(profileGirl);
    setProfileImageData(null);
  };

  // PERSONAL DETAILS
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [college, setCollege] = useState("");
  const [tagline, setTagline] = useState("");
  const [tags, setTags] = useState([]);

  // ABOUT
  const [about, setAbout] = useState("");

  // SKILLS
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");

  // EDUCATION
  const [education, setEducation] = useState([]);

  const [newEducation, setNewEducation] = useState({
    period: "",
    degree: "",
    institution: "",
    detail: "",
  });

  // PROJECTS
  const [projects, setProjects] = useState([]);

  const [newProject, setNewProject] = useState({
    type: "",
    title: "",
    description: "",
    technologies: "",
  });

  // ACHIEVEMENTS
  const [achievements, setAchievements] = useState([]);

  const [newAchievement, setNewAchievement] = useState({
    title: "",
    description: "",
  });

  // REMINDERS
  const [reminders, setReminders] = useState([]);
  const [showReminderForm, setShowReminderForm] = useState(false);

  const [newReminder, setNewReminder] = useState({
    title: "",
    category: "Application",
    date: "",
    time: "",
  });

  // MILESTONES AND PERSONAL NOTE
  const [milestones, setMilestones] = useState([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteDescription, setNoteDescription] = useState("");
  const [noteSignoff, setNoteSignoff] = useState("");

  // LOAD PROFILE FROM BACKEND
  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("careerbridgeToken");

      if (!token) {
        alert("Please log in again.");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:8080/api/student/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Could not load your profile.");
        }

        const data = await response.json();

        let saved = {};

        try {
          saved = data.profileData
            ? JSON.parse(data.profileData)
            : {};
        } catch {
          saved = {};
        }

        setName(data.name || "");
        setRole(saved.role || "");
        setCollege(saved.college || "");
        setTagline(saved.tagline || "");
        setTags(Array.isArray(saved.tags) ? saved.tags : []);
        setAbout(saved.about || "");

        setSkills(
          data.skills
            ? data.skills.split(",").map((s) => s.trim()).filter(Boolean)
            : []
        );

        setEducation(Array.isArray(saved.education) ? saved.education : []);
        setProjects(Array.isArray(saved.projects) ? saved.projects : []);
        setAchievements(Array.isArray(saved.achievements) ? saved.achievements : []);
        setReminders(Array.isArray(saved.reminders) ? saved.reminders : []);
        setMilestones(Array.isArray(saved.milestones) ? saved.milestones : []);

        setNoteTitle(saved.noteTitle || "");
        setNoteDescription(saved.noteDescription || "");
        setNoteSignoff(saved.noteSignoff || "");

        setProfileImageData(saved.profileImage || null);
        setProfileImage(saved.profileImage || profileGirl);

        localStorage.setItem("careerbridgeStudentName", data.name || "");
        window.dispatchEvent(new Event("careerbridgeNameChanged"));

        setProfileLoaded(true);
      } catch (error) {
        console.error("Profile loading error:", error);
        alert("Unable to load your profile. Please try again.");
      }
    };

    loadProfile();
  }, []);

  // SAVE PROFILE TO BACKEND
  const saveProfileToBackend = async () => {
    const token = localStorage.getItem("careerbridgeToken");

    if (!token) {
      alert("Please log in again.");
      return false;
    }

    const profileData = {
      role,
      college,
      tagline,
      tags,
      about,
      education,
      projects,
      achievements,
      reminders,
      milestones,
      noteTitle,
      noteDescription,
      noteSignoff,
      profileImage: profileImageData,
    };

    setSavingProfile(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/student/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name,
            course: null,
            graduationYear: null,
            skills: skills.join(", "),
            resumeLink: null,
            profileData: JSON.stringify(profileData),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Profile could not be saved.");
      }

      localStorage.setItem("careerbridgeStudentName", name.trim());
      window.dispatchEvent(new Event("careerbridgeNameChanged"));

      return true;
    } catch (error) {
      console.error("Profile saving error:", error);
      alert("Could not save your profile. Please try again.");
      return false;
    } finally {
      setSavingProfile(false);
    }
  };

  const handleFinishEditing = async () => {
    if (!profileLoaded || savingProfile) return;

    const success = await saveProfileToBackend();

    if (success) {
      setEditing(false);
      alert("Profile saved successfully.");
    }
  };

  useEffect(() => {
    if (name.trim()) {
      localStorage.setItem("careerbridgeStudentName", name.trim());
      window.dispatchEvent(new Event("careerbridgeNameChanged"));
    }
  }, [name]);

  // GENERAL HELPERS
  const updateItem = (setter, items, id, field, value) => {
    setter(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeItem = (setter, items, id) => {
    setter(items.filter((item) => item.id !== id));
  };

  // SKILLS
  const addSkill = () => {
    const skill = newSkill.trim();

    if (
      !skill ||
      skills.some((item) => item.toLowerCase() === skill.toLowerCase())
    ) {
      return;
    }

    setSkills([...skills, skill]);
    setNewSkill("");
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((item) => item !== skill));
  };

  // TAGS
  const updateTag = (index, value) => {
    setTags(tags.map((tag, i) => (i === index ? value : tag)));
  };

  const addTag = () => {
    setTags([...tags, "New interest"]);
  };

  const removeTag = (index) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  // EDUCATION
  const addEducation = (e) => {
    e.preventDefault();

    if (!newEducation.degree.trim()) return;

    setEducation([
      ...education,
      { ...newEducation, id: Date.now() },
    ]);

    setNewEducation({
      period: "",
      degree: "",
      institution: "",
      detail: "",
    });
  };

  // PROJECTS
  const addProject = (e) => {
    e.preventDefault();

    if (!newProject.title.trim()) return;

    setProjects([
      ...projects,
      { ...newProject, id: Date.now() },
    ]);

    setNewProject({
      type: "",
      title: "",
      description: "",
      technologies: "",
    });
  };

  // ACHIEVEMENTS
  const addAchievement = (e) => {
    e.preventDefault();

    if (!newAchievement.title.trim()) return;

    setAchievements([
      ...achievements,
      { ...newAchievement, id: Date.now() },
    ]);

    setNewAchievement({
      title: "",
      description: "",
    });
  };

  // REMINDERS
  const addReminder = (e) => {
    e.preventDefault();

    if (!newReminder.title.trim() || !newReminder.date) return;

    setReminders([
      ...reminders,
      { ...newReminder, id: Date.now(), done: false },
    ]);

    setNewReminder({
      title: "",
      category: "Application",
      date: "",
      time: "",
    });

    setShowReminderForm(false);
  };

  const toggleReminder = (id) => {
    setReminders(
      reminders.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter((item) => item.id !== id));
  };

  const upcoming = reminders
    .filter((item) => !item.done)
    .sort(
      (a, b) =>
        new Date(`${a.date}T${a.time || "23:59"}`) -
        new Date(`${b.date}T${b.time || "23:59"}`)
    );

  const completed = reminders.filter((item) => item.done).length;

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });

  // CALENDAR
  const today = new Date();

  const monthName = today.toLocaleDateString("en-IN", {
    month: "long",
  });

  const year = today.getFullYear();
  const firstDay = new Date(year, today.getMonth(), 1).getDay();

  const daysInMonth = new Date(
    year,
    today.getMonth() + 1,
    0
  ).getDate();

  const calendarCells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const reminderDays = reminders
    .filter((item) => !item.done && item.date)
    .map((item) => new Date(`${item.date}T00:00:00`))
    .filter(
      (date) =>
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === year
    )
    .map((date) => date.getDate());

  return (
    <div className="student-profile-page">
      <Sidebar activePage="My Profile" />

      <div className="profile-workspace">
        <StudentHeader />

        <main className="profile-content">
          <div className="profile-topline">
            <div>
              <span className="profile-eyebrow">
                YOUR SPACE · YOUR STORY
              </span>
              <h1>
                My Profile<span className="heading-period">.</span>
              </h1>
              <p>A little space to show the person behind the potential.</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <div className="profile-account-pill">
                <span className="account-live-dot"></span>
                Student profile
              </div>

              <button
                style={editButtonStyle}
                onClick={() => {
                  if (editing) {
                    handleFinishEditing();
                  } else if (profileLoaded) {
                    setEditing(true);
                  }
                }}
                disabled={!profileLoaded || savingProfile}
              >
                {editing
                  ? savingProfile
                    ? "Saving..."
                    : "✓ Finish editing"
                  : "✎ Edit Profile"}
              </button>
            </div>
          </div>

          <div className="profile-layout">
            <div className="profile-main-column">

              {/* HERO */}
              <section className="profile-hero">
                <div className="hero-decoration hero-circle"></div>
                <div className="hero-decoration hero-star">✳</div>
                <div className="hero-decoration hero-small-star">✦</div>

                <div className="hero-copy">
                  <span className="hero-overline">HELLO, I'M</span>

                  {editing ? (
                    <>
                      <input
                        style={inputStyle}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                      />
                      <input
                        style={inputStyle}
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Your role"
                      />
                      <input
                        style={inputStyle}
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="Your college"
                      />
                    </>
                  ) : (
                    <>
                      <h2>
                        {name.split(" ")[0]}
                        <br />
                        {name.split(" ").slice(1).join(" ")}
                        <span>.</span>
                      </h2>
                      <p className="hero-role">{role}</p>
                      <p className="hero-college">{college}</p>
                    </>
                  )}

                  <div className="hero-tags">
                    {tags.map((tag, index) => (
                      <span key={index}>
                        {editing ? (
                          <>
                            <input
                              style={{ ...inputStyle, width: "125px", display: "inline-block", margin: 0 }}
                              value={tag}
                              onChange={(e) => updateTag(index, e.target.value)}
                            />
                            <button
                              style={smallButtonStyle}
                              onClick={() => removeTag(index)}
                            >
                              ×
                            </button>
                          </>
                        ) : (
                          tag
                        )}
                      </span>
                    ))}
                  </div>

                  {editing && (
                    <button style={smallButtonStyle} onClick={addTag}>
                      + Add tag
                    </button>
                  )}
                </div>

                {/* EXISTING ILLUSTRATION - UNCHANGED */}
                <div className="hero-art">
                  <div className="art-orbit"></div>
                  <div className="art-sun"></div>
                  <div className="art-plant">
                    <span></span><span></span><span></span>
                  </div>
                  {/* PROFILE ILLUSTRATION */}
                  <div className="hero-art">
                    <img
                      src={profileImage}
                      alt="Profile illustration"
                      className="profile-illustration"
                    />
                  </div>
                  <div className="art-book">
                    <span></span><span></span>
                  </div>
                  <div className="art-sparkle">✦</div>
                </div>

                <div className="hero-bottom-note">
                  <span>✧</span>
                  {editing ? (
                    <input
                      style={{ ...inputStyle, maxWidth: "260px", display: "inline-block" }}
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                    />
                  ) : (
                    tagline
                  )}
                </div>
              </section>

              {/* QUICK NUMBERS */}
              <section className="profile-stats">
                <div className="stat-block stat-lavender">
                  <span className="stat-symbol">✳</span>
                  <div>
                    <strong>{skills.length.toString().padStart(2, "0")}</strong>
                    <span>Skills in my toolkit</span>
                  </div>
                </div>

                <div className="stat-block stat-peach">
                  <span className="stat-symbol">↗</span>
                  <div>
                    <strong>{projects.length.toString().padStart(2, "0")}</strong>
                    <span>Projects & experiences</span>
                  </div>
                </div>

                <div className="stat-block stat-blue">
                  <span className="stat-symbol">✧</span>
                  <div>
                    <strong>{achievements.length.toString().padStart(2, "0")}</strong>
                    <span>Achievements</span>
                  </div>
                </div>
              </section>

              {/* ABOUT */}
              <section className="profile-section about-section">
                <div className="section-title-row">
                  <div>
                    <span className="section-eyebrow">01 / THE INTRODUCTION</span>
                    <h3>A little about me<span>.</span></h3>
                  </div>
                  {editing && <span className="section-side-note">Editing</span>}
                </div>

                {editing ? (
                  <textarea
                    style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                  />
                ) : (
                  <div className="about-copy">
                    <span className="quote-mark">“</span>
                    <p>{about}</p>
                  </div>
                )}
              </section>

              {/* SKILLS */}
              <section className="profile-section skills-section">
                <div className="section-title-row">
                  <div>
                    <span className="section-eyebrow">02 / MY TOOLKIT</span>
                    <h3>Things I work with<span>.</span></h3>
                  </div>
                  <span className="section-side-note">
                    {skills.length} skills added
                  </span>
                </div>

                <div className="skill-cloud">
                  {skills.map((skill, index) => (
                    <span
                      className={`skill-pill skill-tone-${index % 4}`}
                      key={skill}
                    >
                      {skill}
                      {editing && (
                        <button
                          onClick={() => removeSkill(skill)}
                          aria-label={`Remove ${skill}`}
                        >
                          ×
                        </button>
                      )}
                    </span>
                  ))}
                </div>

                {editing && (
                  <div className="skill-add">
                    <input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addSkill()}
                      placeholder="Add another skill..."
                    />
                    <button onClick={addSkill}>+ Add skill</button>
                  </div>
                )}
              </section>

              {/* EDUCATION */}
              <section className="profile-section education-section">
                <div className="section-title-row">
                  <div>
                    <span className="section-eyebrow">03 / THE LEARNING CURVE</span>
                    <h3>Education<span>.</span></h3>
                  </div>
                  <span className="education-stamp">STUDENT LIFE</span>
                </div>

                {education.map((item) => (
                  <div className="education-entry" key={item.id}>
                    <div className="education-marker">
                      <span></span>
                    </div>

                    <div className="education-content">
                      {editing ? (
                        <>
                          <input
                            style={inputStyle}
                            value={item.period}
                            placeholder="Period"
                            onChange={(e) =>
                              updateItem(setEducation, education, item.id, "period", e.target.value)
                            }
                          />
                          <input
                            style={inputStyle}
                            value={item.degree}
                            placeholder="Degree / qualification"
                            onChange={(e) =>
                              updateItem(setEducation, education, item.id, "degree", e.target.value)
                            }
                          />
                          <input
                            style={inputStyle}
                            value={item.institution}
                            placeholder="Institution"
                            onChange={(e) =>
                              updateItem(setEducation, education, item.id, "institution", e.target.value)
                            }
                          />
                          <input
                            style={inputStyle}
                            value={item.detail}
                            placeholder="Additional details"
                            onChange={(e) =>
                              updateItem(setEducation, education, item.id, "detail", e.target.value)
                            }
                          />
                          <button
                            style={smallButtonStyle}
                            onClick={() => removeItem(setEducation, education, item.id)}
                          >
                            Delete education
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="education-period">{item.period}</span>
                          <h4>{item.degree}</h4>
                          <p>{item.institution}</p>
                          <span className="education-detail">{item.detail}</span>
                        </>
                      )}
                    </div>

                    <div className="education-illustration">✧</div>
                  </div>
                ))}

                {editing && (
                  <form onSubmit={addEducation} style={{ marginTop: "15px" }}>
                    <h4>Add education</h4>
                    <input
                      style={inputStyle}
                      placeholder="Period"
                      value={newEducation.period}
                      onChange={(e) => setNewEducation({ ...newEducation, period: e.target.value })}
                    />
                    <input
                      style={inputStyle}
                      placeholder="Degree / qualification"
                      value={newEducation.degree}
                      onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                      required
                    />
                    <input
                      style={inputStyle}
                      placeholder="Institution"
                      value={newEducation.institution}
                      onChange={(e) => setNewEducation({ ...newEducation, institution: e.target.value })}
                    />
                    <input
                      style={inputStyle}
                      placeholder="Additional details"
                      value={newEducation.detail}
                      onChange={(e) => setNewEducation({ ...newEducation, detail: e.target.value })}
                    />
                    <button type="submit" style={smallButtonStyle}>+ Add education</button>
                  </form>
                )}
              </section>

              {/* PROJECTS */}
              <section className="profile-section projects-section">
                <div className="section-title-row">
                  <div>
                    <span className="section-eyebrow">04 / MADE WITH CURIOSITY</span>
                    <h3>Projects & experience<span>.</span></h3>
                  </div>
                  <span className="section-side-note">A work in progress</span>
                </div>

                {projects.map((project, index) => (
                  <article
                    className={`project-feature ${index % 2 === 1 ? "project-feature-second" : ""}`}
                    key={project.id}
                  >
                    <div className="project-number">
                      {(index + 1).toString().padStart(2, "0")}
                    </div>

                    <div className="project-content">
                      {editing ? (
                        <>
                          <input
                            style={inputStyle}
                            value={project.type}
                            placeholder="Project type"
                            onChange={(e) =>
                              updateItem(setProjects, projects, project.id, "type", e.target.value)
                            }
                          />
                          <input
                            style={inputStyle}
                            value={project.title}
                            placeholder="Project name"
                            onChange={(e) =>
                              updateItem(setProjects, projects, project.id, "title", e.target.value)
                            }
                          />
                          <textarea
                            style={inputStyle}
                            value={project.description}
                            placeholder="Project description"
                            onChange={(e) =>
                              updateItem(setProjects, projects, project.id, "description", e.target.value)
                            }
                          />
                          <input
                            style={inputStyle}
                            value={project.technologies}
                            placeholder="Technologies (comma separated)"
                            onChange={(e) =>
                              updateItem(setProjects, projects, project.id, "technologies", e.target.value)
                            }
                          />
                          <button
                            style={smallButtonStyle}
                            onClick={() => removeItem(setProjects, projects, project.id)}
                          >
                            Delete project
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="project-type">{project.type}</span>
                          <h4>{project.title}</h4>
                          <p>{project.description}</p>
                          <div className="project-tech">
                            {(project.technologies || "").split(",").map((tech, i) => (
                              <span key={i}>{tech.trim()}</span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    {index % 2 === 0 ? (
                      <div className="project-art project-art-one">
                        <div className="mini-window">
                          <div className="mini-window-top"><i></i><i></i><i></i></div>
                          <div className="mini-window-line"></div>
                          <div className="mini-window-card"></div>
                          <div className="mini-window-card short"></div>
                        </div>
                        <span>✦</span>
                      </div>
                    ) : (
                      <div className="project-art project-art-two">
                        <div className="project-sun"></div>
                        <div className="project-mountain"></div>
                        <span>✧</span>
                      </div>
                    )}
                  </article>
                ))}

                {editing && (
                  <form onSubmit={addProject} style={{ marginTop: "18px" }}>
                    <h4>Add project / experience</h4>
                    <input
                      style={inputStyle}
                      placeholder="Project type"
                      value={newProject.type}
                      onChange={(e) => setNewProject({ ...newProject, type: e.target.value })}
                    />
                    <input
                      style={inputStyle}
                      placeholder="Project name"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      required
                    />
                    <textarea
                      style={inputStyle}
                      placeholder="Description"
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    />
                    <input
                      style={inputStyle}
                      placeholder="Technologies (comma separated)"
                      value={newProject.technologies}
                      onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                    />
                    <button type="submit" style={smallButtonStyle}>+ Add project</button>
                  </form>
                )}
              </section>

              {/* ACHIEVEMENTS */}
              <section className="profile-section achievement-section">
                <div className="section-title-row">
                  <div>
                    <span className="section-eyebrow">05 / SMALL WINS MATTER</span>
                    <h3>Achievements<span>.</span></h3>
                  </div>
                </div>

                <div className="achievement-grid">
                  {achievements.map((item, index) => (
                    <div className="achievement-item" key={item.id}>
                      <span className={`achievement-icon ${index % 2 === 1 ? "achievement-icon-peach" : ""}`}>
                        {index % 2 === 0 ? "✦" : "↗"}
                      </span>

                      <div>
                        {editing ? (
                          <>
                            <input
                              style={inputStyle}
                              value={item.title}
                              placeholder="Achievement title"
                              onChange={(e) =>
                                updateItem(setAchievements, achievements, item.id, "title", e.target.value)
                              }
                            />
                            <input
                              style={inputStyle}
                              value={item.description}
                              placeholder="Description"
                              onChange={(e) =>
                                updateItem(setAchievements, achievements, item.id, "description", e.target.value)
                              }
                            />
                            <button
                              style={smallButtonStyle}
                              onClick={() => removeItem(setAchievements, achievements, item.id)}
                            >
                              Delete
                            </button>
                          </>
                        ) : (
                          <>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {editing && (
                  <form onSubmit={addAchievement} style={{ marginTop: "15px" }}>
                    <h4>Add achievement</h4>
                    <input
                      style={inputStyle}
                      placeholder="Achievement title"
                      value={newAchievement.title}
                      onChange={(e) => setNewAchievement({ ...newAchievement, title: e.target.value })}
                      required
                    />
                    <input
                      style={inputStyle}
                      placeholder="Description"
                      value={newAchievement.description}
                      onChange={(e) => setNewAchievement({ ...newAchievement, description: e.target.value })}
                    />
                    <button type="submit" style={smallButtonStyle}>+ Add achievement</button>
                  </form>
                )}
              </section>
            </div>

            {/* RIGHT RAIL */}
            <aside className="profile-side-column">

              {/* REMINDERS */}
              <section className="reminder-card">
                <div className="rail-heading">
                  <div>
                    <span className="section-eyebrow">YOUR LITTLE PLANNER</span>
                    <h3>Deadlines &<br />reminders<span>.</span></h3>
                  </div>
                  <div className="rail-icon">♧</div>
                </div>

                <p className="rail-description">
                  Keep the important things on your radar.
                </p>

                <button
                  className="reminder-add-button"
                  onClick={() => setShowReminderForm(!showReminderForm)}
                >
                  + Create a reminder
                </button>

                {showReminderForm && (
                  <form className="reminder-form" onSubmit={addReminder}>
                    <input
                      placeholder="Reminder title"
                      value={newReminder.title}
                      onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                      required
                    />

                    <select
                      value={newReminder.category}
                      onChange={(e) => setNewReminder({ ...newReminder, category: e.target.value })}
                    >
                      <option>Application</option>
                      <option>Assignment</option>
                      <option>Meeting</option>
                      <option>Personal</option>
                    </select>

                    <input
                      type="date"
                      value={newReminder.date}
                      onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })}
                      required
                    />

                    <input
                      type="time"
                      value={newReminder.time}
                      onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                    />

                    <button type="submit" className="dark-button">
                      Save reminder
                    </button>
                  </form>
                )}

                <div className="reminder-counts">
                  <div>
                    <strong>{upcoming.length.toString().padStart(2, "0")}</strong>
                    <span>Upcoming</span>
                  </div>
                  <div>
                    <strong>{completed.toString().padStart(2, "0")}</strong>
                    <span>Completed</span>
                  </div>
                </div>

                <div className="reminder-items">
                  {upcoming.length === 0 ? (
                    <div className="reminder-empty">
                      <span>✧</span>
                      <p>Nothing pending. Enjoy the breathing room!</p>
                    </div>
                  ) : (
                    upcoming.map((item) => (
                      <div className="reminder-entry" key={item.id}>
                        <button
                          className="reminder-tick"
                          onClick={() => toggleReminder(item.id)}
                          aria-label="Mark reminder completed"
                        ></button>

                        <div className="reminder-entry-copy">
                          {editing ? (
                            <>
                              <input
                                style={inputStyle}
                                value={item.title}
                                onChange={(e) =>
                                  updateItem(setReminders, reminders, item.id, "title", e.target.value)
                                }
                              />
                              <select
                                style={inputStyle}
                                value={item.category}
                                onChange={(e) =>
                                  updateItem(setReminders, reminders, item.id, "category", e.target.value)
                                }
                              >
                                <option>Application</option>
                                <option>Assignment</option>
                                <option>Meeting</option>
                                <option>Personal</option>
                              </select>
                              <input
                                style={inputStyle}
                                type="date"
                                value={item.date}
                                onChange={(e) =>
                                  updateItem(setReminders, reminders, item.id, "date", e.target.value)
                                }
                              />
                              <input
                                style={inputStyle}
                                type="time"
                                value={item.time}
                                onChange={(e) =>
                                  updateItem(setReminders, reminders, item.id, "time", e.target.value)
                                }
                              />
                            </>
                          ) : (
                            <>
                              <span className={`reminder-tag tag-${item.category.toLowerCase()}`}>
                                {item.category}
                              </span>
                              <h4>{item.title}</h4>
                              <p>
                                {formatDate(item.date)}
                                {item.time ? ` · ${item.time}` : ""}
                              </p>
                            </>
                          )}
                        </div>

                        <button
                          className="reminder-delete"
                          onClick={() => deleteReminder(item.id)}
                          aria-label="Delete reminder"
                        >
                          ×
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {completed > 0 && (
                  <p className="completed-message">
                    ✓ {completed} reminder{completed > 1 ? "s" : ""} completed. Nice work!
                  </p>
                )}
              </section>

              {/* MINI CALENDAR */}
              <section className="calendar-card">
                <div className="calendar-heading">
                  <div>
                    <span className="section-eyebrow">PLAN AHEAD</span>
                    <h3>{monthName} <span>{year}</span></h3>
                  </div>
                  <span className="calendar-sparkle">✳</span>
                </div>

                <div className="calendar-grid calendar-weekdays">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                    <span key={`${day}-${index}`}>{day}</span>
                  ))}
                </div>

                <div className="calendar-grid calendar-days">
                  {calendarCells.map((day, index) => (
                    <span
                      key={index}
                      className={[
                        day === today.getDate() ? "calendar-today" : "",
                        day && reminderDays.includes(day) ? "calendar-has-event" : "",
                      ].join(" ")}
                    >
                      {day || ""}
                    </span>
                  ))}
                </div>

                <div className="calendar-legend">
                  <span><i className="legend-today"></i> Today</span>
                  <span><i className="legend-event"></i> Has reminder</span>
                </div>
              </section>

              {/* MILESTONES */}
              <section className="milestone-card">
                <span className="section-eyebrow">COMING UP</span>
                <h3>Little milestones<span>.</span></h3>

                <div className="milestone-list">
                  {milestones.map((item, index) => (
                    <div className="milestone-row" key={item.id}>
                      <span className={`milestone-icon ${["milestone-lavender", "milestone-peach", "milestone-blue"][index % 3]}`}>
                        {["✦", "↗", "◎"][index % 3]}
                      </span>

                      <div>
                        {editing ? (
                          <>
                            <input
                              style={inputStyle}
                              value={item.title}
                              onChange={(e) =>
                                updateItem(setMilestones, milestones, item.id, "title", e.target.value)
                              }
                            />
                            <input
                              style={inputStyle}
                              value={item.description}
                              onChange={(e) =>
                                updateItem(setMilestones, milestones, item.id, "description", e.target.value)
                              }
                            />
                            <button
                              style={smallButtonStyle}
                              onClick={() => removeItem(setMilestones, milestones, item.id)}
                            >
                              Delete
                            </button>
                          </>
                        ) : (
                          <>
                            <strong>{item.title}</strong>
                            <p>{item.description}</p>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {editing && (
                  <button
                    style={smallButtonStyle}
                    onClick={() =>
                      setMilestones([
                        ...milestones,
                        {
                          id: Date.now(),
                          title: "New milestone",
                          description: "Add your next goal.",
                        },
                      ])
                    }
                  >
                    + Add milestone
                  </button>
                )}
              </section>

              {/* PROFILE NOTE */}
              <section className="profile-note-card">
                <span className="note-star">✳</span>
                <span className="section-eyebrow">A NOTE TO YOU</span>

                {editing ? (
                  <>
                    <input
                      style={inputStyle}
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                    />
                    <textarea
                      style={{ ...inputStyle, minHeight: "90px" }}
                      value={noteDescription}
                      onChange={(e) => setNoteDescription(e.target.value)}
                    />
                    <input
                      style={inputStyle}
                      value={noteSignoff}
                      onChange={(e) => setNoteSignoff(e.target.value)}
                    />
                  </>
                ) : (
                  <>
                    <h3>{noteTitle}</h3>
                    <p>{noteDescription}</p>
                    <span className="note-signoff">{noteSignoff}</span>
                  </>
                )}
              </section>
            </aside>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default StudentProfile;
