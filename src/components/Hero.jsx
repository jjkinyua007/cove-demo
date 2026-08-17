import { ArrowDownRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-image" />

      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-eyebrow">
          COVE / STREETWEAR / 026
        </p>

        <h1>
          FIND
          <span>YOUR</span>
          SPACE.
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            Everyday streetwear built for movement,
            individuality and the city.
          </p>

          <Link to="/shop" className="hero-button">
  Explore the drop
  <ArrowDownRight size={18} />
</Link>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll to explore</span>
        <div />
      </div>
    </section>
  );
}

export default Hero;