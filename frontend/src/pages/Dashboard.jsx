
import StudentHeader from "../components/dashboard/StudentHeader";
import { useEffect, useMemo, useRef, useState } from "react";
import girlImage from "../assets/dashboard/image1.png";
import guyImage from "../assets/dashboard/image2.png";
import airplaneImage from "../assets/illustrations/airplane.png";
import "./Dashboard.css";
import Sidebar from "../components/dashboard/Sidebar";
import discoverImage from "../assets/illustrations/discover.png.jpeg";
import exploreImage from "../assets/illustrations/explore.png.jpeg";
import connectImage from "../assets/illustrations/connect.png.jpeg";
import Footer from "../components/Footer";

const domains = [
  "All opportunities",
  "Web Development",
  "Software Development",
  "Data Science",
  "Design",
];

function Dashboard() {
  const [search, setSearch] = useState("");
  const [activeDomain, setActiveDomain] = useState("All opportunities");
  const [activeFilter, setActiveFilter] = useState("All");
  const [saved, setSaved] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [planeProgress, setPlaneProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [studentSkills, setStudentSkills] = useState([]);

  const storyRef = useRef(null);

  // Load actual opportunities and the logged-in student's profile
  useEffect(() => {
    const controller = new AbortController();

    const loadDashboard = async () => {
      try {
        const token =
          localStorage.getItem("careerbridgeToken") ||
          sessionStorage.getItem("careerbridgeToken");

        // Load shared opportunities from the backend
        const opportunityResponse = await fetch(
          "http://localhost:8080/api/opportunities",
          { signal: controller.signal }
        );

        if (!opportunityResponse.ok) {
          throw new Error("Could not load opportunities.");
        }

        const opportunityData = await opportunityResponse.json();

        const actualOpportunities = opportunityData.map((item, index) => ({
          id: item.id,
          role: item.title,
          company: item.company,
          type: item.type,
          domain: item.domain,
          location: item.location,
          duration: item.duration,
          skills: Array.isArray(item.skills)
            ? item.skills
            : item.skills
              ? item.skills.split(",").map((skill) => skill.trim())
              : [],
          deadline: item.deadline,
          theme: ["lavender", "peach", "blue"][index % 3],
        }));

        setOpportunities(actualOpportunities);

        // Load personal information only for an authenticated student
        if (token) {
          const profileResponse = await fetch(
            "http://localhost:8080/api/student/profile",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
              signal: controller.signal,
            }
          );
if (profileResponse.ok) {
  const profileData = await profileResponse.json();

  setStudentName(profileData.name || "");

  localStorage.setItem(
    "careerbridgeStudentName",
    profileData.name || ""
  );

  // Read the student's saved skills
  let savedSkills = [];

  if (Array.isArray(profileData.skills)) {
    savedSkills = profileData.skills;
  } else if (typeof profileData.skills === "string") {
    savedSkills = profileData.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  // Also check the extended profile information
  let extraProfile = {};

  try {
    extraProfile =
      typeof profileData.profileData === "string"
        ? JSON.parse(profileData.profileData || "{}")
        : profileData.profileData || {};
  } catch {
    extraProfile = {};
  }

  if (Array.isArray(extraProfile.skills)) {
    savedSkills = [...savedSkills, ...extraProfile.skills];
  }

  const uniqueSkills = [
    ...new Set(
      savedSkills
        .map((skill) => String(skill).trim())
        .filter(Boolean)
    ),
  ];

  setStudentSkills(uniqueSkills);

  window.dispatchEvent(new Event("careerbridgeNameChanged"));
}
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Dashboard loading error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => controller.abort();
  }, []);

  // Paper airplane animation
  useEffect(() => {
    const updatePlane = () => {
      if (!storyRef.current) return;

      const rect = storyRef.current.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const distance = Math.min(Math.max(-rect.top, 0), travel);
      const progress = travel > 0 ? distance / travel : 0;

      setPlaneProgress(progress);
    };

    window.addEventListener("scroll", updatePlane, { passive: true });
    window.addEventListener("resize", updatePlane);
    updatePlane();

    return () => {
      window.removeEventListener("scroll", updatePlane);
      window.removeEventListener("resize", updatePlane);
    };
  }, []);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesSearch =
        `${item.role || ""} ${item.company || ""} ${(item.skills || []).join(" ")}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesDomain =
        activeDomain === "All opportunities" ||
        item.domain === activeDomain;

      const matchesType =
        activeFilter === "All" || item.type === activeFilter;

      return matchesSearch && matchesDomain && matchesType;
    });
  }, [opportunities, search, activeDomain, activeFilter]);
  const recommendedOpportunities = useMemo(() => {
  if (studentSkills.length === 0) {
    return [];
  }

  const normalize = (value) =>
    String(value).trim().toLowerCase();

  const studentSkillSet = new Set(
    studentSkills.map(normalize)
  );

  return filteredOpportunities.filter((item) =>
    item.skills.some((skill) =>
      studentSkillSet.has(normalize(skill))
    )
  );
}, [filteredOpportunities, studentSkills]);

  const toggleSaved = (id) => {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const applyOpportunity = () => {
    alert(
      "Application submission is not available yet. Your application will appear here once the application feature is connected."
    );
  };

  const planeLeft = 37 + planeProgress * 24;
  const planeTop = 19 + planeProgress * 53;
  const planeRotation = -8 + planeProgress * 20;

  return (
    <div className="cb-dashboard">
      <Sidebar
        activePage="Dashboard"
        applicationCount={0}
      />

      <main className="cb-main" id="home">
        <StudentHeader breadcrumb="Workspace / Dashboard" />

        <div className="cb-content">
          <section className="cb-welcome">
            <div>
              <span className="cb-eyebrow">YOUR CAREER SPACE</span>
              <h1>
                Hey there, <span>{studentName || "Student"}!</span>
              </h1>
              <p>Your next opportunity might be just around the corner.</p>
            </div>
          </section>

          {/* JOURNEY CARDS */}
          <section className="cb-journey-cards">
            <article className="cb-journey-card cb-discover">
              <img
                src={discoverImage}
                alt="Discover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="cb-journey-copy">
                <span>01 / DISCOVER</span>
                <h3>Discover</h3>
                <p>Find what sparks your interest.</p>
              </div>
            </article>

            <article className="cb-journey-card cb-explore">
              <img
                src={exploreImage}
                alt="Explore"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="cb-journey-copy">
                <span>02 / EXPLORE</span>
                <h3>Explore</h3>
                <p>Turn curiosity into capability.</p>
              </div>
            </article>

            <article className="cb-journey-card cb-connect">
              <img
                src={connectImage}
                alt="Connect"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="cb-journey-copy">
                <span>03 / CONNECT</span>
                <h3>Connect</h3>
                <p>Bring your next opportunity closer.</p>
              </div>
            </article>
          </section>

          <section className="cb-search-panel" id="opportunities">
            <div className="cb-search-heading">
              <div>
                <span className="cb-eyebrow">FIND YOUR NEXT MOVE</span>
                <h2>What are you looking for?</h2>
                <p>
                  Discover opportunities that match your interests and skills.
                </p>
              </div>
              <div className="cb-search-decoration">⌕</div>
            </div>

            <div className="cb-search-row">
              <div className="cb-search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search roles, companies or skills..."
                  aria-label="Search opportunities"
                />
              </div>

              <button
                className={`cb-filter-button ${showFilters ? "selected" : ""}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                ☷ Filters
              </button>
            </div>

            {showFilters && (
              <div className="cb-filter-options">
                <span>Opportunity type:</span>
                {["All", "Internship", "Training"].map((type) => (
                  <button
                    key={type}
                    className={activeFilter === type ? "chosen" : ""}
                    onClick={() => setActiveFilter(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}

            <div className="cb-domain-row">
              <span className="cb-domain-label">EXPLORE BY DOMAIN</span>
              <div className="cb-domain-chips">
                {domains.map((domain) => (
                  <button
                    key={domain}
                    onClick={() => setActiveDomain(domain)}
                    className={activeDomain === domain ? "active" : ""}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* CONNECTED TWO-SCENE STORY */}
          <section className="cb-story" ref={storyRef}>
            <div className="cb-story-heading">
              <span className="cb-eyebrow">YOUR JOURNEY STARTS HERE</span>
              <h2>
                Explore. Discover. <span>Move forward.</span>
              </h2>
            </div>

            <div className="cb-story-scene cb-scene-one">
              <div className="cb-character cb-girl">
                <img
                  src={girlImage}
                  alt="Student exploring opportunities"
                />
              </div>

              <div className="cb-scene-copy cb-copy-one">
                <span className="cb-scene-number">01 / EXPLORE</span>
                <h3>Every search<br />starts a story.</h3>
                <p>
                  Look beyond the usual. Explore internships, training
                  opportunities and experiences that help you grow.
                </p>
                <a href="#opportunities" className="cb-text-link">
                  Find your next opportunity <span>↗</span>
                </a>
              </div>
            </div>

            <div
              className="cb-airplane"
              style={{
                left: `${planeLeft}%`,
                top: `${planeTop}%`,
                transform: `translate(-50%, -50%) rotate(${planeRotation}deg)`,
              }}
            >
              <img src={airplaneImage} alt="" />
            </div>

            <div className="cb-story-scene cb-scene-two">
              <div className="cb-scene-copy cb-copy-two">
                <span className="cb-scene-number">02 / DISCOVER</span>
                <h3>Something good<br />is headed your way.</h3>
                <p>
                  Find opportunities picked around your interests and skills.
                  Your next step could be closer than you think.
                </p>
                <a href="#recommendations" className="cb-text-link">
                  See what's picked for you <span>↗</span>
                </a>
              </div>

              <div className="cb-character cb-guy">
                <img
                  src={guyImage}
                  alt="Student discovering opportunities"
                />
              </div>
            </div>
          </section>

          {/* OPPORTUNITIES FROM DATABASE */}
          <section className="cb-recommendations" id="recommendations">
            <div className="cb-section-heading">
              <div>
                <span className="cb-eyebrow">A LITTLE HEAD START</span>
                <h2>Picked for you <span></span></h2>
                <p>
                  Opportunities that could be a great match for your skills.
                </p>
              </div>
              <a href="#opportunities" className="cb-view-all">
                Explore all ↗
              </a>
            </div>

            <div className="cb-opportunity-grid">
             {recommendedOpportunities.map((item) => (
                <article
                  className={`cb-opportunity-card ${item.theme}`}
                  key={item.id}
                >
                  <div className="cb-card-top">
                    <span className="cb-card-type">{item.type}</span>
                    <button
                      className={`cb-save ${
                        saved.includes(item.id) ? "saved" : ""
                      }`}
                      onClick={() => toggleSaved(item.id)}
                      aria-label="Save opportunity"
                    >
                      {saved.includes(item.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="cb-company-symbol">
                    {item.company?.charAt(0) || "•"}
                  </div>

                  <h3>{item.role}</h3>
                  <p className="cb-company-name">{item.company}</p>

                  <div className="cb-card-details">
                    {item.location && <span>⌖ {item.location}</span>}
                    {item.duration && <span>◷ {item.duration}</span>}
                  </div>

                  {item.skills.length > 0 && (
                    <div className="cb-skills">
                      {item.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  )}

                  <div className="cb-card-footer">
                    <span className="cb-deadline">
                      {item.deadline ? `Until ${item.deadline}` : ""}
                    </span>
                    <button
                      className="cb-apply-button"
                      onClick={applyOpportunity}
                    >
                      Apply now ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>

{!loading && recommendedOpportunities.length === 0 && (
  <div className="cb-empty-state">
    <span>⌕</span>

    <h3>
      {studentSkills.length === 0
        ? "Let's get to know your skills!"
        : "No matching opportunities right now"}
    </h3>

    <p>
      {studentSkills.length === 0
        ? "Add your skills to your profile so we can recommend opportunities that match you."
        : "We couldn't find opportunities matching your current skills. Explore your profile and keep building your skills!"}
    </p>

    <button
      onClick={() => {
        setSearch("");
        setActiveDomain("All opportunities");
        setActiveFilter("All");
      }}
    >
      Clear filters
    </button>
  </div>
)}
          </section>

          <section className="cb-bottom-grid">
            <div className="cb-progress-card" id="progress">
              <div className="cb-mini-illustration">✦</div>
              <span className="cb-eyebrow">YOUR NEXT STEP</span>
              <h3>Build a profile<br />that gets noticed.</h3>
              <p>
                Add your skills, projects and experience to make your profile
                stand out.
              </p>
              <a href="#profile">Complete your profile ↗</a>
            </div>

            <div className="cb-activity-card" id="applications">
              <div className="cb-activity-heading">
                <div>
                  <span className="cb-eyebrow">KEEP AN EYE ON IT</span>
                  <h3>Application activity</h3>
                </div>
                <span className="cb-activity-icon">▤</span>
              </div>

              <div className="cb-activity-stat">
                <strong>0</strong>
                <span>No applications submitted yet</span>
              </div>

              <div className="cb-activity-line">
                <span />
              </div>

              <a href="#applications">View my applications ↗</a>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
