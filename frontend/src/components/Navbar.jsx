
import "./Navbar.css";

function Navbar({ onLogin, onSignup }) {
  return (
    <nav className="navbar">

      <a href="#home" className="navbar-logo">
        Career<span>Bridge.</span>
      </a>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#domains">Explore Domains</a>
        <a href="#about">About Us</a>
      </div>

      <div className="navbar-actions">

        <a
          href="/login"
          className="navbar-login"
          onClick={(e) => {
            e.preventDefault();
            onLogin();
          }}
        >
          Log In
        </a>

        <a
          href="/signup"
          className="navbar-signup"
          onClick={(e) => {
            e.preventDefault();
            onSignup();
          }}
        >
          Get Started <span>↗</span>
        </a>

      </div>

    </nav>
  );
}

export default Navbar;
