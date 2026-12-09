
import { useMemo, useState } from "react";
import "./AdminDashboard.css";
import Footer from "../components/Footer";
import logo from "../assets/illustrations/logo.png";

const initialOpportunities = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "PixelCraft Studio",
    type: "Internship",
    domain: "Web Development",
    location: "Remote",
    duration: "3 months",
    deadline: "2026-12-18",
    status: "Active",
    description:
      "Work with the development team to build responsive websites and interactive web experiences.",
    eligibility: "Students with HTML, CSS and JavaScript knowledge.",
  },
  {
    id: 2,
    title: "Java Developer Intern",
    company: "CodeNest Technologies",
    type: "Internship",
    domain: "Software Development",
    location: "Hybrid",
    duration: "6 months",
    deadline: "2026-12-22",
    status: "Active",
    description:
      "Contribute to backend application development using Java.",
    eligibility: "Students with basic Java and SQL knowledge.",
  },
  {
    id: 3,
    title: "Web Development Trainee",
    company: "BrightLabs",
    type: "Training",
    domain: "Web Development",
    location: "Remote",
    duration: "2 months",
    deadline: "2026-12-26",
    status: "Closed",
    description:
      "Build your web development foundation through guided practical tasks.",
    eligibility: "Students interested in web development.",
  },
];

const emptyForm = {
  title: "",
  company: "",
  type: "Internship",
  domain: "Web Development",
  location: "Remote",
  duration: "",
  deadline: "",
  status: "Active",
  description: "",
  eligibility: "",
};

const formatDate = (date) => {
  if (!date) return "Not set";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function AdminDashboard() {
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [activePage, setActivePage] = useState("Overview");
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const activeCount = opportunities.filter(
    (item) => item.status === "Active"
  ).length;

  const closedCount = opportunities.filter(
    (item) => item.status === "Closed"
  ).length;

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) =>
      `${item.title} ${item.company} ${item.domain}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [opportunities, search]);

  const openAddForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setActivePage("Add Opportunity");
  };

  const openEditForm = (item) => {
    setFormData({ ...item });
    setEditingId(item.id);
    setActivePage("Add Opportunity");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      setOpportunities((current) =>
        current.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item
        )
      );
    } else {
      setOpportunities((current) => [
        { ...formData, id: Date.now() },
        ...current,
      ]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setActivePage("Manage Opportunities");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (!confirmed) return;

    setOpportunities((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const handleToggleStatus = (id) => {
    setOpportunities((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Active" ? "Closed" : "Active",
            }
          : item
      )
    );
  };

  const pageTitle =
    activePage === "Overview"
      ? "Overview"
      : activePage === "Manage Opportunities"
        ? "Manage opportunities"
        : editingId
          ? "Edit opportunity"
          : "Add opportunity";

  return (
    <div className="admin-layout">
     
<aside className="admin-sidebar">
  <div className="admin-brand">
    <img src={logo} alt="CareerBridge logo" className="admin-brand-logo" />
    <span>CareerBridge</span>
  </div>

  <div className="admin-profile">
    <img
      src="/profile.jpg"
      alt="Admin profile"
      className="admin-profile-avatar"
    />
    <div className="admin-profile-details">
      <p>Hello,</p>
      <strong>Admin</strong>
    </div>
  </div>

  <div className="admin-nav-section">
    <span className="admin-nav-label">WORKSPACE</span>

    <nav className="admin-navigation">
      <button
        className={activePage === "Overview" ? "active" : ""}
        onClick={() => setActivePage("Overview")}
      >
        <span className="admin-nav-icon">⌂</span>
        <span>Overview</span>
      </button>

      <button
        className={activePage === "Manage Opportunities" ? "active" : ""}
        onClick={() => setActivePage("Manage Opportunities")}
      >
        <span className="admin-nav-icon">▤</span>
        <span>Manage opportunities</span>
      </button>

      <button
        className={activePage === "Add Opportunity" ? "active" : ""}
        onClick={openAddForm}
      >
        <span className="admin-nav-icon">＋</span>
        <span>Add opportunity</span>
      </button>
    </nav>
  </div>

  <div className="admin-sidebar-bottom">
    <a href="/" className="admin-logout">
      <span>↪</span>
      Log out
    </a>
  </div>
</aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-page-heading">
            <span className="admin-breadcrumb">
              CAREERBRIDGE <span>/</span> ADMIN
            </span>
            <h1>{pageTitle}</h1>
          </div>

          <div className="admin-top-user">
            <div className="admin-top-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Workspace</span>
            </div>
          </div>
        </header>

        <div className="admin-content">
          {activePage === "Overview" && (
            <>
              <section className="admin-welcome">
                <div className="admin-welcome-copy">
                  <span className="admin-eyebrow">YOUR ADMIN SPACE</span>
                  <h2>
                    Let's make things <span>happen.</span>
                  </h2>
                  <p>
                    Keep track of your listings and help students discover
                    their next opportunity.
                  </p>
                </div>

                <button
  className="admin-text-button"
  onClick={() => setActivePage("Manage Opportunities")}
>
</button>

                <div className="admin-welcome-decoration">
                  <div className="admin-decoration-circle circle-one" />
                  <div className="admin-decoration-circle circle-two" />
            
                  </div>
              </section>

              <section className="admin-stats">
                <article className="admin-stat-card stat-lavender">
                  <div className="admin-stat-top">
                    <span>Total opportunities</span>
                    <span className="admin-stat-icon">▤</span>
                  </div>
                  <strong className="admin-stat-number">
                    {opportunities.length.toString().padStart(2, "0")}
                  </strong>
                  <small>All published listings</small>
                  <div className="admin-stat-line" />
                </article>

                <article className="admin-stat-card stat-peach">
                  <div className="admin-stat-top">
                    <span>Active listings</span>
                    <span className="admin-stat-icon">◉</span>
                  </div>
                  <strong className="admin-stat-number">
                    {activeCount.toString().padStart(2, "0")}
                  </strong>
                  <small>Currently accepting applications</small>
                  <div className="admin-stat-line" />
                </article>

                <article className="admin-stat-card stat-blue">
                  <div className="admin-stat-top">
                    <span>Closed listings</span>
                    <span className="admin-stat-icon">✓</span>
                  </div>
                  <strong className="admin-stat-number">
                    {closedCount.toString().padStart(2, "0")}
                  </strong>
                  <small>No longer accepting applications</small>
                  <div className="admin-stat-line" />
                </article>
              </section>

              <section className="admin-panel">
                <div className="admin-panel-heading">
                  <div>
                    <span className="admin-eyebrow">LISTING OVERVIEW</span>
                    <h2>Recently added opportunities</h2>
                    <p>A quick look at your latest listings.</p>
                  </div>

                  <button
                    className="admin-text-button"
                    onClick={() => setActivePage("Manage Opportunities")}
                  >
                    View all <span>↗</span>
                  </button>
                </div>

                <div className="admin-recent-list">
                  {opportunities.slice(0, 4).map((item, index) => (
                    
<div className="admin-recent-row" key={item.id}>
  <div className="admin-recent-opportunity">
    <div className={`admin-company-mark mark-${index % 3}`}>
      {item.company.charAt(0).toUpperCase()}
    </div>

    <div className="admin-recent-info">
      <strong>{item.title}</strong>
      <span>{item.company}</span>
    </div>
  </div>

  <div className="admin-recent-location">
    <small>LOCATION</small>
    <strong>{item.location || "Not specified"}</strong>
  </div>

  <div className="admin-recent-type">
    <span>{item.type}</span>
    <small>{item.domain}</small>
  </div>

  <div className="admin-recent-deadline">
    <small>DEADLINE</small>
    <strong>{formatDate(item.deadline)}</strong>
  </div>

  <span className={`admin-status ${item.status.toLowerCase()}`}>
    <i />
    {item.status}
  </span>

  <button
    className="admin-edit-icon"
    title="Edit opportunity"
    onClick={() => openEditForm(item)}
  >
    ↗
  </button>
</div>

                  ))}

                  {opportunities.length === 0 && (
                    <div className="admin-empty">
                      <span>▤</span>
                      <h3>No opportunities yet</h3>
                      <p>Add your first listing to get started.</p>
                      <button
                        className="admin-primary-button"
                        onClick={openAddForm}
                      >
                        ＋ Add opportunity
                      </button>
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          {activePage === "Manage Opportunities" && (
            <section className="admin-panel manage-panel">
              <div className="admin-panel-heading">
                <div>
                  <span className="admin-eyebrow">YOUR LISTINGS</span>
                  <h2>All opportunities</h2>
                  <p>Review, update or close your published listings.</p>
                </div>

                <button
                  className="admin-primary-button"
                  onClick={openAddForm}
                >
                  <span>＋</span> Add opportunity
                </button>
              </div>

              <div className="admin-manage-toolbar">
                <div className="admin-search">
                  <span>⌕</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by role, company or domain..."
                  />
                </div>

                <span className="admin-results-count">
                  {filteredOpportunities.length} listings
                </span>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>OPPORTUNITY</th>
                      <th>LOCATION</th>
                      <th>DEADLINE</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOpportunities.map((item, index) => (
                      <tr key={item.id}>
                        <td>
                          <div className="admin-table-opportunity">
                            <div className={`admin-company-mark mark-${index % 3}`}>
                              {item.company.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <strong>{item.title}</strong>
                              <small>{item.company} · {item.type}</small>
                            </div>
                          </div>
                        </td>
                        <td>{item.location}</td>
                        <td>{formatDate(item.deadline)}</td>
                        <td>
                          <span
                            className={`admin-status ${item.status.toLowerCase()}`}
                          >
                            <i />
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <div className="admin-row-actions">
                            <button onClick={() => openEditForm(item)}>
                              Edit
                            </button>
                            <button onClick={() => handleToggleStatus(item.id)}>
                              {item.status === "Active" ? "Close" : "Reopen"}
                            </button>
                            <button
                              className="delete-action"
                              onClick={() => handleDelete(item.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredOpportunities.length === 0 && (
                  <div className="admin-empty">
                    <span>⌕</span>
                    <h3>No matching opportunities</h3>
                    <p>Try another search or add a new listing.</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {activePage === "Add Opportunity" && (
            <section className="admin-panel admin-form-panel">
              <div className="admin-panel-heading">
                <div>
                  <span className="admin-eyebrow">OPPORTUNITY DETAILS</span>
                  <h2>
                    {editingId !== null
                      ? "Edit opportunity"
                      : "Create a new listing"}
                  </h2>
                  <p>
                    Add the details students need to explore this opportunity.
                  </p>
                </div>
              </div>

              <form className="admin-form" onSubmit={handleSubmit}>
                <div className="admin-form-section">
                  <div className="admin-form-section-heading">
                    <span>01</span>
                    <div>
                      <strong>Basic information</strong>
                      <small>Tell students what this opportunity is about.</small>
                    </div>
                  </div>

                  <div className="admin-form-grid">
                    <label>
                      Opportunity title <b>*</b>
                      <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Frontend Developer Intern"
                        required
                      />
                    </label>

                    <label>
                      Company / Organization <b>*</b>
                      <input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Enter organization name"
                        required
                      />
                    </label>

                    <label>
                      Opportunity type
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                      >
                        <option>Internship</option>
                        <option>Training</option>
                        <option>Job</option>
                      </select>
                    </label>

                    <label>
                      Domain
                      <select
                        name="domain"
                        value={formData.domain}
                        onChange={handleChange}
                      >
                        <option>Web Development</option>
                        <option>Software Development</option>
                        <option>Data Science</option>
                        <option>Design</option>
                        <option>Marketing</option>
                        <option>Other</option>
                      </select>
                    </label>
                  </div>
                </div>

                <div className="admin-form-section">
                  <div className="admin-form-section-heading">
                    <span>02</span>
                    <div>
                      <strong>Opportunity details</strong>
                      <small>Share the practical details and requirements.</small>
                    </div>
                  </div>

                  <div className="admin-form-grid">
                    <label>
                      Location
                      <select
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                      >
                        <option>Remote</option>
                        <option>Hybrid</option>
                        <option>On-site</option>
                      </select>
                    </label>

                    <label>
                      Duration <b>*</b>
                      <input
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="e.g. 3 months"
                        required
                      />
                    </label>

                    <label>
                      Application deadline <b>*</b>
                      <input
                        type="date"
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <label>
                      Listing status
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                      >
                        <option>Active</option>
                        <option>Closed</option>
                      </select>
                    </label>

                    <label className="full-width">
                      Description <b>*</b>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the role, responsibilities and what students will learn..."
                        rows="4"
                        required
                      />
                    </label>

                    <label className="full-width">
                      Eligibility requirements
                      <textarea
                        name="eligibility"
                        value={formData.eligibility}
                        onChange={handleChange}
                        placeholder="Mention required skills, qualifications or criteria..."
                        rows="3"
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button
                    type="button"
                    className="admin-cancel-button"
                    onClick={() => {
                      setFormData(emptyForm);
                      setEditingId(null);
                      setActivePage("Manage Opportunities");
                    }}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="admin-primary-button">
                    {editingId !== null ? "Save changes" : "Publish opportunity"}
                    <span>↗</span>
                  </button>
                </div>
              </form>
            </section>
          )}

          <Footer/>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
