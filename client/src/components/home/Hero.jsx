import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          AI-Powered <span>Career Guidance</span>
        </h1>

        <p>
          Discover the right career path with AI-powered recommendations,
          resume analysis, personalized learning roadmaps, and interview
          preparation.
        </p>

        <div className="hero-buttons">
          <Link className="primary-btn" to="/register">
            Get Started
          </Link>
          <a className="secondary-btn" href="#how-it-works">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
