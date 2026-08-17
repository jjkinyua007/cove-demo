import { ArrowUpRight } from "lucide-react";
import "./CollectionsPreview.css";

const collections = [
  {
    number: "01",
    title: "CORE",
    description: "The everyday COVE uniform.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=90",
  },
  {
    number: "02",
    title: "AFTER DARK",
    description: "Built for the hours after sunset.",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1600&q=90",
  },
  {
    number: "03",
    title: "RAW / 026",
    description: "Limited pieces. No repeats.",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1600&q=90",
  },
];

function CollectionsPreview() {
  return (
    <section className="collections-preview">
      <div className="collections-heading">
        <div>
          <p className="collections-label">COVE / COLLECTIONS</p>

          <h2>
            FIND
            <span>YOUR</span>
            COVE.
          </h2>
        </div>

        <p className="collections-intro">
          Different pieces. Different moods.
          One space for all of them.
        </p>
      </div>

      <div className="collections-list">
        {collections.map((collection) => (
          <a
            href="/collections"
            className="collection-card"
            key={collection.number}
          >
            <div className="collection-image">
              <img
                src={collection.image}
                alt={collection.title}
              />

              <div className="collection-overlay" />
            </div>

            <div className="collection-number">
              {collection.number}
            </div>

            <div className="collection-content">
              <p>{collection.description}</p>

              <h3>{collection.title}</h3>
            </div>

            <div className="collection-arrow">
              <ArrowUpRight size={22} />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default CollectionsPreview;