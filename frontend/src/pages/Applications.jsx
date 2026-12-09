
import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import "./Applications.css";
import StudentHeader from "../components/dashboard/StudentHeader";
import Footer from "../components/Footer";
const initialApplications = [
  {
    id: 1,
    role: "Frontend Developer Intern",
    company: "PixelCraft Studio",
    type: "Internship",
    appliedOn: "06 Dec 2026",
    deadline: "18 Dec 2026",
    status: "Under Review",
    accent: "lavender",
    symbol: "✳",
  },
  {
    id: 2,
    role: "Java Developer Intern",
    company: "CodeNest Technologies",
    type: "Internship",
    appliedOn: "04 Dec 2026",
    deadline: "22 Dec 2026",
    status: "Shortlisted",
    accent: "peach",
    symbol: "</>",
  },
  {
    id: 3,
    role: "Web Development Trainee",
    company: "BrightLabs",
    type: "Training",
    appliedOn: "02 Dec 2026",
    deadline: "26 Dec 2026",
    status: "Submitted",
    accent: "blue",
    symbol: "✧",
  },
];

function Applications() {
  const [applications] = useState(initialApplications);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Submitted", "Under Review", "Shortlisted", "Rejected"];

  const filteredApplications =
    activeFilter === "All"
      ? applications
      : applications.filter((item) => item.status === activeFilter);

  const countByStatus = (status) =>
    status === "All"
      ? applications.length
      : applications.filter((item) => item.status === status).length;

  return (
    <div className="applications-layout">
      <Sidebar
        activePage="Applications"
        applicationCount={applications.length}
      />

      <main className="applications-main">
        <StudentHeader breadcrumb="Workspace / Applications" />
        <div className="applications-content">
          <section className="applications-welcome">
            <div>
              <span className="app-eyebrow">YOUR APPLICATION JOURNEY</span>
              <h1>Every step <span>counts.</span></h1>
              <p>
                Keep track of where you've applied and what's happening next.
              </p>
            </div>

          </section>

          <section className="application-stats">
            <div className="application-stat-card">
              <span className="stat-icon lavender-icon">▤</span>
              <div>
                <strong>{applications.length}</strong>
                <p>Total applications</p>
              </div>
            </div>

            <div className="application-stat-card">
              <span className="stat-icon peach-icon">◷</span>
              <div>
                <strong>{countByStatus("Under Review")}</strong>
                <p>Under review</p>
              </div>
            </div>

            <div className="application-stat-card">
              <span className="stat-icon blue-icon">✦</span>
              <div>
                <strong>{countByStatus("Shortlisted")}</strong>
                <p>Shortlisted</p>
              </div>
            </div>
          </section>

          <section className="applications-list-section">
            <div className="applications-section-heading">
              <div>
                <span className="app-eyebrow">YOUR TRACKER</span>
                <h2>Application activity</h2>
                <p>All your applications, together in one place.</p>
              </div>
              <span className="application-total">
                {filteredApplications.length} shown
              </span>
            </div>

            <div className="application-filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? "active" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  <span>{countByStatus(filter)}</span>
                </button>
              ))}
            </div>

            <div className="application-list">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application) => (
                  <article className="application-card" key={application.id}>
                    <div className={`application-symbol ${application.accent}`}>
                      {application.symbol}
                    </div>

                    <div className="application-info">
                      <h3>{application.role}</h3>
                      <p>{application.company}</p>
                      <div className="application-meta">
                        <span>{application.type}</span>
                        <span>Applied {application.appliedOn}</span>
                      </div>
                    </div>

                    <div className="application-status-area">
                      <span
                        className={`application-status ${application.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {application.status}
                      </span>
                      <small>Deadline: {application.deadline}</small>
                    </div>

                    <span className="application-arrow">↗</span>
                  </article>
                ))
              ) : (
                <div className="applications-empty">
                  <span>✧</span>
                  <h3>No applications in this category</h3>
                  <p>Try another filter to see your applications.</p>
                  <button onClick={() => setActiveFilter("All")}>
                    View all applications
                  </button>
                </div>
              )}
            </div>
          </section>

         <Footer />
        </div>
      </main>
    </div>
  );
}

export default Applications;
