
import StudentHeader from "../components/dashboard/StudentHeader";
import { useEffect, useMemo, useState } from "react";
import "./Opportunities.css";
import Sidebar from "../components/dashboard/Sidebar";
const opportunitiesData = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "PixelCraft Studio",
    type: "Internship",
    domain: "Web Development",
    location: "Remote",
    duration: "3 months",
    skills: ["HTML", "CSS", "JavaScript"],
    match: 92,
    deadline: "18 Dec 2026",
   description:
  "Work with the development team to build responsive websites and interactive web experiences. This opportunity is ideal for someone who enjoys frontend development and creative problem-solving.",
eligibility:
  "Students pursuing BCA, B.Tech or a related degree with basic HTML, CSS and JavaScript knowledge.",
accent: "lavender",
    
    symbol: "✳",
  },
  {
    id: 2,
    title: "Java Developer Intern",
    company: "CodeNest Technologies",
    type: "Internship",
    domain: "Software Development",
    location: "Hybrid",
    duration: "6 months",
    skills: ["Java", "SQL", "OOP"],
    match: 86,
    deadline: "22 Dec 2026",
   description:
  "Learn and contribute to backend application development using Java. Work alongside developers on practical software development tasks.",
eligibility:
  "Students pursuing computer science or related degrees with basic Java and OOP knowledge.",
accent: "peach",
    
    symbol: "</>",
  },
  {
    id: 3,
    title: "Web Development Trainee",
    company: "BrightLabs",
    type: "Training",
    domain: "Web Development",
    location: "Remote",
    duration: "2 months",
    skills: ["HTML", "CSS", "React"],
    match: 81,
    deadline: "26 Dec 2026",
  description:
  "Build your web development foundation through guided tasks, practical assignments and a collaborative learning environment.",
eligibility:
  "Beginners interested in web development with basic HTML and CSS knowledge.",
accent: "blue",
    symbol: "✧",
  },
  {
    id: 4,
    title: "Python Development Intern",
    company: "NextWave Solutions",
    type: "Internship",
    domain: "Software Development",
    location: "On-site",
    duration: "4 months",
    skills: ["Python", "SQL", " problem solving"],
    match: 78,
    deadline: "29 Dec 2026",
    description:
  "Assist with Python-based application development, testing and documentation while gaining practical experience.",
eligibility:
  "Students with basic Python programming and problem-solving knowledge.",
accent: "peach",
    symbol: "{ }",
  },
  {
    id: 5,
    title: "UI Design Intern",
    company: "The Design Room",
    type: "Internship",
    domain: "Design",
    location: "Remote",
    duration: "3 months",
    skills: ["Figma", "Prototyping", "Layouts"],
    match: 74,
    deadline: "02 Jan 2027",
    description:
  "Support the design team in creating clear, accessible and engaging digital experiences through wireframes and prototypes.",
eligibility:
  "Students interested in digital design with basic Figma knowledge.",
accent: "lavender",
    symbol: "◈",
  },
  {
    id: 6,
    title: "Data Analytics Trainee",
    company: "DataSpring",
    type: "Training",
    domain: "Data Science",
    location: "Hybrid",
    duration: "3 months",
    skills: ["Python", "Excel", "SQL"],
    match: 70,
    deadline: "05 Jan 2027",
    description:
  "Explore data analysis workflows and learn to turn raw information into useful insights through practical exercises.",
eligibility:
  "Students interested in data analysis with basic Excel or Python knowledge.",

    accent: "blue",
    symbol: "↗",
  },
];

const domains = [
  "All opportunities",
  "Web Development",
  "Software Development",
  "Data Science",
  "Design",
];

function OpportunityCard({
  opportunity,
  saved,
  applied,
  onSave,
  onApply,
  onDetails,
}) {
  return (
    <article className={`opportunity-card ${opportunity.accent}`}>
      <div className="opportunity-card-top">
        <div className={`company-symbol ${opportunity.accent}`}>
          {opportunity.symbol}
        </div>

        <button
          className={`save-button ${saved ? "is-saved" : ""}`}
          onClick={() => onSave(opportunity.id)}
          aria-label={saved ? "Remove saved opportunity" : "Save opportunity"}
          title={saved ? "Remove saved opportunity" : "Save opportunity"}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="opportunity-company">{opportunity.company}</div>
      <h3>{opportunity.title}</h3>

      <div className="opportunity-meta">
        <span>{opportunity.type}</span>
        <span>{opportunity.location}</span>
        <span>{opportunity.duration}</span>
      </div>

      <div className="opportunity-skills">
        {opportunity.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="opportunity-card-bottom">
        <div className="match-info">
          <div className="match-ring" style={{ "--match": `${opportunity.match}%` }}>
            <span>{opportunity.match}%</span>
          </div>
          <div>
            <strong>Skill match</strong>
            <small>Based on your skills</small>
          </div>
        </div>

        <div className="deadline-info">
          <small>Apply before</small>
          <strong>{opportunity.deadline}</strong>
        </div>
      </div>

      <div className="opportunity-actions">
        <button className="details-button" onClick={() => onDetails(opportunity)}>
          View details
        </button>
        <button
          className={`apply-button ${applied ? "applied" : ""}`}
          onClick={() => onApply(opportunity.id)}
          disabled={applied}
        >
          {applied ? "Applied ✓" : "Apply now"}
        </button>
      </div>
    </article>
  );
}

export default function Opportunities() {
  const [apiOpportunities, setApiOpportunities] = useState([]);
  const [apiLoading, setApiLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  useEffect(() => {
    const displayOpportunities = opportunitiesData.map((original) => {
  const apiData = apiOpportunities.find(
    (item) => item.id === original.id
  );

  if (!apiData) return original;

  return {
    ...original,
    ...apiData,
    symbol: apiData.symbol === "?" ? original.symbol : apiData.symbol,
  };
});
  const fetchOpportunities = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/opportunities"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch opportunities");
      }

      const data = await response.json();
      setApiOpportunities(data);
      setApiError("");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setApiLoading(false);
    }
  };

  fetchOpportunities();
}, []);
  const [search, setSearch] = useState("");
  const [activeDomain, setActiveDomain] = useState("All opportunities");
  const [typeFilter, setTypeFilter] = useState("All types");
  const [locationFilter, setLocationFilter] = useState("All locations");
  const [sortBy, setSortBy] = useState("Recommended");
  const [saved, setSaved] = useState([]);
  const [applied, setApplied] = useState([]);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredOpportunities = useMemo(() => {
let results = opportunitiesData.filter((opportunity) => {
  const searchText = search.toLowerCase();
      const matchesSearch =
        opportunity.title.toLowerCase().includes(searchText) ||
        opportunity.company.toLowerCase().includes(searchText) ||
        opportunity.domain.toLowerCase().includes(searchText) ||
        opportunity.location.toLowerCase().includes(searchText) ||
        opportunity.skills.join(" ").toLowerCase().includes(searchText);

      const matchesDomain =
        activeDomain === "All opportunities" ||
        opportunity.domain === activeDomain;

      const matchesType =
        typeFilter === "All types" || opportunity.type === typeFilter;

      const matchesLocation =
        locationFilter === "All locations" ||
        opportunity.location === locationFilter;

      const matchesSaved = !showSavedOnly || saved.includes(opportunity.id);

      return (
        matchesSearch &&
        matchesDomain &&
        matchesType &&
        matchesLocation &&
        matchesSaved
      );
    });

    if (sortBy === "Highest match") {
      results.sort((a, b) => b.match - a.match);
    } else if (sortBy === "Closing soon") {
      results.sort(
        (a, b) =>
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
    }

    return results;
  }, [
    search,
    activeDomain,
    typeFilter,
    locationFilter,
    sortBy,
    saved,
    showSavedOnly,
  ]);

  const toggleSaved = (id) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const handleApply = (id) => {
    setApplied((current) =>
      current.includes(id) ? current : [...current, id]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setActiveDomain("All opportunities");
    setTypeFilter("All types");
    setLocationFilter("All locations");
    setSortBy("Recommended");
    setShowSavedOnly(false);
  };

  return (
    <div className="opportunities-layout">
     <Sidebar
  activePage="Opportunities"
  applicationCount={applied.length}
/>

      <main className="opportunities-main">
        <StudentHeader breadcrumb="Workspace / Opportunities" />

        <section className="opp-hero">
          <div className="hero-decoration hero-star-one">✦</div>
          <div className="hero-decoration hero-star-two">✧</div>
          <div className="hero-decoration hero-dot-one" />
          <div className="hero-decoration hero-dot-two" />
          <div className="hero-decoration hero-orbit" />
          <div className="hero-decoration hero-spark">✳</div>

          <div className="opp-hero-content">
            <span className="opp-eyebrow">
              <span className="eyebrow-dot" />
              DISCOVER WHAT'S NEXT
            </span>

            <h1>
              Every opportunity
              <br />
              has a <span>story.</span>
              <br />
              What's yours?
            </h1>

            <p>
              Explore possibilities, find your fit, and make your next move.
            </p>

            <div className="hero-mini-stats">
              <span><b>{opportunitiesData.length}</b> opportunities to explore</span>
              <i />
              <span><b>{saved.length}</b> saved by you</span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-circle circle-back" />
            <div className="hero-art-circle circle-front" />
            <div className="hero-art-card">
              <span className="art-card-icon">✦</span>
              <span className="art-card-line long" />
              <span className="art-card-line medium" />
              <div className="art-card-tags">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="hero-art-note">
              <span>✧</span>
              Your next chapter
            </div>
            <div className="hero-art-star">✳</div>
          </div>
        </section>

        <section className="opp-search-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">THE SEARCH BEGINS</span>
              <h2>Find your kind of opportunity</h2>
              <p>Search by role, company, skill or domain.</p>
            </div>
            <div className="search-decoration">⌕</div>
          </div>

          <div className="opp-search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Try “Frontend Developer” or “Java”..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button className="clear-search" onClick={() => setSearch("")}>
                ×
              </button>
            )}
            <span className="search-hint">SEARCH</span>
          </div>

          <div className="domain-heading">
            <span>EXPLORE BY DOMAIN</span>
            <span className="domain-heading-decoration">✧</span>
          </div>

          <div className="domain-chips">
            {domains.map((domain, index) => (
              <button
                key={domain}
                className={`domain-chip chip-${index} ${
                  activeDomain === domain ? "selected" : ""
                }`}
                onClick={() => setActiveDomain(domain)}
              >
                <span>{["✦", "</>", "⌘", "↗", "◈"][index]}</span>
                {domain}
              </button>
            ))}
          </div>

          <div className="filter-row">
            <div className="filter-group">
              <label htmlFor="type-filter">Opportunity type</label>
              <select
                id="type-filter"
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
              >
                <option>All types</option>
                <option>Internship</option>
                <option>Training</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="location-filter">Location</label>
              <select
                id="location-filter"
                value={locationFilter}
                onChange={(event) => setLocationFilter(event.target.value)}
              >
                <option>All locations</option>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </div>

            <div className="filter-group sort-group">
              <label htmlFor="sort-filter">Sort by</label>
              <select
                id="sort-filter"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option>Recommended</option>
                <option>Highest match</option>
                <option>Closing soon</option>
              </select>
            </div>

            <button className="reset-filters" onClick={resetFilters}>
              ↺ Reset filters
            </button>
          </div>
        </section>

        <section className="opp-results-section">
          <div className="results-heading">
            <div>
              <span className="section-kicker">CURATED POSSIBILITIES</span>
              <h2>
                {showSavedOnly ? "Your saved opportunities" : "Opportunities for you"}
              </h2>
              <p>
                {filteredOpportunities.length}{" "}
                {filteredOpportunities.length === 1
                  ? "opportunity"
                  : "opportunities"}{" "}
                found
              </p>
            </div>

            <button
              className={`saved-toggle ${showSavedOnly ? "active" : ""}`}
              onClick={() => setShowSavedOnly((current) => !current)}
            >
              <span>♡</span>
              {showSavedOnly ? "Show all" : `Saved (${saved.length})`}
            </button>
          </div>

          {filteredOpportunities.length > 0 ? (
            <div className="opportunity-grid">
              {filteredOpportunities.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  saved={saved.includes(opportunity.id)}
                  applied={applied.includes(opportunity.id)}
                  onSave={toggleSaved}
                  onApply={handleApply}
                  onDetails={setSelectedOpportunity}
                />
              ))}
            </div>
          ) : (
            <div className="opp-empty-state">
              <div className="empty-illustration">✧</div>
              <h3>No opportunities found just yet.</h3>
              <p>Try changing your search or adjusting the filters.</p>
              <button onClick={resetFilters}>Clear all filters</button>
            </div>
          )}
        </section>

        <footer className="opp-footer">
          <span>CareerBridge</span>
          <span>Every next step begins somewhere. ✦</span>
        </footer>
      </main>

      {selectedOpportunity && (
        <div
          className="opp-modal-backdrop"
          onClick={() => setSelectedOpportunity(null)}
        >
          <div
            className="opp-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedOpportunity(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <div className={`modal-symbol ${selectedOpportunity.accent}`}>
              {selectedOpportunity.symbol}
            </div>

            <span className="section-kicker">OPPORTUNITY DETAILS</span>
            <h2>{selectedOpportunity.title}</h2>
            <p className="modal-company">{selectedOpportunity.company}</p>

            <div className="modal-facts">
              <span>{selectedOpportunity.type}</span>
              <span>{selectedOpportunity.location}</span>
              <span>{selectedOpportunity.duration}</span>
            </div>

            <p className="modal-description">
              {selectedOpportunity.description}
            </p>
            <div className="modal-eligibility">
  <h4>Who can apply?</h4>
  <p>{selectedOpportunity.eligibility}</p>
</div>
            <h4>Skills you're likely to use</h4>
            <div className="opportunity-skills modal-skills">
              {selectedOpportunity.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="modal-deadline">
              <span>Application deadline</span>
              <strong>{selectedOpportunity.deadline}</strong>
            </div>

            <button
              className="modal-apply"
              disabled={applied.includes(selectedOpportunity.id)}
              onClick={() => handleApply(selectedOpportunity.id)}
            >
              {applied.includes(selectedOpportunity.id)
                ? "Application marked as submitted ✓"
                : "Apply for this opportunity"}
            </button>

            <p className="modal-note">
              This is a frontend demonstration. Applications are not yet sent to a backend.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
