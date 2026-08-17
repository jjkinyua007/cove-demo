import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import "./Collections.css";

const collections = [
  {
    number: "01",
    title: "CORE",
    subtitle: "THE FOUNDATION",
    description:
      "The pieces that define the everyday COVE uniform.",
    count: "03 PIECES",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1800&q=90",
  },
  {
    number: "02",
    title: "AFTER DARK",
    subtitle: "BUILT FOR THE NIGHT",
    description:
      "Dark tones, relaxed silhouettes and pieces made for after hours.",
    count: "02 PIECES",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1800&q=90",
  },
  {
    number: "03",
    title: "RAW / 026",
    subtitle: "LIMITED EDITION",
    description:
      "A limited COVE experiment. Less predictable. More personal.",
    count: "03 PIECES",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1800&q=90",
  },
];

function Collections() {
  return (
    <>
      <Navbar />

      <main className="collections-page">

        <section className="collections-hero">
          <div className="collections-label">
            <span>COVE / COLLECTIONS</span>
            <span>026</span>
          </div>

          <h1>
            THE
            <span>DROPS.</span>
          </h1>

          <p>
            Different moods. Different spaces.
            One COVE.
          </p>
        </section>

        <section className="collections-list">
          {collections.map((collection) => (
            <a
              href="/shop"
              className="collection-card"
              key={collection.number}
            >
              <div className="collection-image">
                <img
                  src={collection.image}
                  alt={collection.title}
                />

                <div className="collection-overlay" />

                <span className="collection-number">
                  {collection.number}
                </span>

                <span className="collection-arrow">
                  <ArrowUpRight size={22} />
                </span>

                <div className="collection-title">
                  <p>{collection.subtitle}</p>
                  <h2>{collection.title}</h2>
                </div>
              </div>

              <div className="collection-info">
                <p>{collection.description}</p>

                <span>{collection.count}</span>
              </div>
            </a>
          ))}
        </section>

        <section className="collections-end">
          <p>COVE / MORE COMING</p>

          <h2>
            STAY
            <span>CURIOUS.</span>
          </h2>
        </section>

      </main>
    </>
  );
}

export default Collections;