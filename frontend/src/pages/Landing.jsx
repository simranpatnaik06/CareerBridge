
import { useEffect, useState } from "react";
import "./Landing.css";

import landingVideo from "../assets/illustrations/landing.webm";
import heroGirl from "../assets/illustrations/hero-girl.png";
import paintingGirl from "../assets/illustrations/Painting-girl.png";
import marketingGirl from "../assets/illustrations/Marketing-girl.png";
import corporateGuy from "../assets/illustrations/Corporate-guy.png";
import vibeCodeGuy from "../assets/illustrations/Vibe-code-guy.png";
function Landing() {

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  const heroMovement = Math.min(scrollY * 0.12, 100);

  const domains = [
    {
      number: "01",
      title: "Design & Creative",
      description: "Turn your imagination into meaningful work.",
      tags: "Graphic Design · Creative · Content",
      image: paintingGirl,
      className: "painting-card"
    },
    {
      number: "02",
      title: "Business & Marketing",
      description: "Bring ideas to life and make things happen.",
      tags: "Marketing · HR · Finance",
      image: marketingGirl,
      className: "marketing-card"
    },
    {
      number: "03",
      title: "Data & Analytics",
      description: "Find patterns, solve problems and make sense of data.",
      tags: "Data Science · Analytics · AI",
      image: corporateGuy,
      className: "corporate-card"
    },
    {
      number: "04",
      title: "Technology & Development",
      description: "Build, code and create the technology of tomorrow.",
      tags: "Web Development · Software · IT",
      image: vibeCodeGuy,
      className: "vibe-card"
    }
  ];

  return (
    <main className="landing-page">

      {/* HERO SECTION */}

      <section className="hero-section" id="home">

        <div className="hero-text">

          <div className="hero-eyebrow">
            <span className="hero-dot"></span>
            YOUR JOURNEY STARTS HERE
          </div>

          <h1>
            Find your place.
            <br />
            <span>Build your future.</span>
          </h1>

          <p>
            The right opportunity can change everything.
            Discover internships, explore new possibilities
            and take the next step in your career journey.
          </p>

          <div className="hero-buttons">

            <a href="#domains" className="hero-primary-btn">
              Explore Opportunities ↗
            </a>

            <a href="#about" className="hero-secondary-btn">
              Discover CareerBridge
            </a>

          </div>

          <div className="hero-caption">
            ✦ Made for students. Built for possibilities.
          </div>

        </div>

        <div className="hero-art">

          <div className="hero-circle"></div>

   <video
  src={landingVideo}
  autoPlay
  muted
  loop
  playsInline
  className="hero-girl"
/>

        </div>

        <div className="hero-scroll">
          <span></span>
          SCROLL TO EXPLORE
        </div>

      </section>


      {/* DOMAIN SECTION */}

      <section className="domains-section" id="domains">

        <div className="domains-heading">

          <div className="section-eyebrow">
            EXPLORE YOUR POSSIBILITIES
          </div>

          <h2>
            Where do you see
            <span> yourself?</span>
          </h2>

          <p>
            Different interests. Different paths.
            Find the domain that feels right for you.
          </p>

        </div>


        <div className="domains-grid">

          {domains.map((domain) => (

            <article
              className={`domain-card ${domain.className}`}
              key={domain.number}
            >

              <div className="domain-art">

                <span className="domain-number">
                  {domain.number}
                </span>

                <img
                  src={domain.image}
                  alt={domain.title}
                  className="domain-character"
                />

              </div>

              <div className="domain-details">

                <h3>{domain.title}</h3>

                <p>{domain.description}</p>

                <div className="domain-tags">
                  {domain.tags}
                </div>

                <a href="/register" className="domain-explore">
                  Explore domain <span>↗</span>
                </a>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <div className="about-art">

          <img
            src={corporateGuy}
            alt="Professional working at a desk with laptop and apple"
          />

        </div>

        <div className="about-text">

          <div className="section-eyebrow">
            MORE THAN JUST OPPORTUNITIES
          </div>

          <h2>
            Your career isn't
            <span> a one-day journey.</span>
          </h2>

          <p>
            Finding the right internship is only the beginning.
            CareerBridge brings opportunities, applications
            and your career progress together in one place.
          </p>

          <div className="about-points">

            <div>
              <span>01</span>
              <p>Discover opportunities that match your interests.</p>
            </div>

            <div>
              <span>02</span>
              <p>Apply and keep track of your applications.</p>
            </div>

            <div>
              <span>03</span>
              <p>Keep moving towards your career goals.</p>
            </div>

          </div>

          <a href="/register" className="hero-primary-btn">
            Start Your Journey ↗
          </a>

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="cta-section">

        <div className="cta-decoration">✳</div>

        <div className="section-eyebrow">
          THE NEXT MOVE IS YOURS
        </div>

        <h2>
          Every big journey
          <br />
          starts somewhere.
        </h2>

        <p>
          Make your next move count. Find opportunities
          that bring you closer to where you want to be.
        </p>

        <a href="/register" className="cta-button">
          Get Started Today ↗
        </a>

      </section>


      {/* FOOTER */}

      <footer className="landing-footer">

        <a href="#home" className="footer-logo">
          Career<span>Bridge.</span>
        </a>

        <p>Your career arc starts here.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#domains">Domains</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-copyright">
          © 2026 CareerBridge. All rights reserved.
        </div>

      </footer>

    </main>
  );
}

export default Landing;
