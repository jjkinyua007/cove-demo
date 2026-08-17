import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-label">
            <span>COVE / ABOUT</span>
            <span>EST. 026</span>
          </div>

          <h1>
            FIND
            <span>YOUR</span>
            SPACE.
          </h1>

          <div className="about-hero-bottom">
            <p>
              COVE is a streetwear space built around
              individuality, movement and everyday
              expression.
            </p>

            <div className="about-scroll">
              <ArrowDownRight size={20} />
              SCROLL
            </div>
          </div>
        </section>

        {/* THE IDEA */}
        <section className="about-idea">
          <div className="about-section-number">
            01 / THE IDEA
          </div>

          <div className="about-idea-content">
            <h2>
              CLOTHES
              <span>WITHOUT</span>
              LIMITS.
            </h2>

            <p>
              COVE exists for people who don't want
              to fit into someone else's definition of
              style.
            </p>

            <p>
              Simple silhouettes. Strong pieces.
              Everyday comfort. A little attitude.
            </p>
          </div>
        </section>

        {/* VISUAL */}
        <section className="about-visual">
          <div className="about-visual-image">
            <img
              src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1800&q=90"
              alt="COVE streetwear collection"
            />

            <div className="about-visual-overlay" />

            <div className="about-visual-text">
              <span>02</span>
              <strong>MOVE DIFFERENT.</strong>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="about-philosophy">
          <div className="about-section-number">
            03 / THE CULTURE
          </div>

          <div className="philosophy-grid">
            <article>
              <span>01</span>
              <h3>MOVE</h3>
              <p>
                Keep moving. Keep changing.
                Never stay inside the same box.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>CREATE</h3>
              <p>
                Style is personal. Build your own
                language instead of copying someone else's.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>EXIST</h3>
              <p>
                Take up space. Be comfortable with
                who you are and where you're going.
              </p>
            </article>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="about-statement">
          <p>COVE / THE SPACE</p>

          <h2>
            NOT FOR
            <span>EVERYONE.</span>
          </h2>

          <div className="statement-line" />

          <p>
            And that's exactly the point.
          </p>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <p>COVE / 026</p>

          <h2>
            FIND
            <span>YOUR</span>
            SPACE.
          </h2>

          <a href="/shop">
            EXPLORE THE DROP
            <ArrowUpRight size={20} />
          </a>
        </section>

      </main>
    </>
  );
}

export default About;