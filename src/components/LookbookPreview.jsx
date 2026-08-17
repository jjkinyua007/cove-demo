import { ArrowUpRight } from "lucide-react";
import "./LookbookPreview.css";

const looks = [
  {
    number: "01",
    title: "CORE",
    subtitle: "THE EVERYDAY PIECE",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=90",
    className: "lookbook-large",
  },
  {
    number: "02",
    title: "AFTER DARK",
    subtitle: "BUILT FOR THE NIGHT",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=90",
    className: "lookbook-small",
  },
  {
    number: "03",
    title: "RAW / 026",
    subtitle: "LIMITED COVE PIECES",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1600&q=90",
    className: "lookbook-large lookbook-offset",
  },
];

function LookbookPreview() {
  return (
    <section className="lookbook-preview">
      <div className="lookbook-header">
        <div>
          <p className="lookbook-label">COVE / LOOKBOOK</p>

          <h2>
            SEE
            <span>THE</span>
            PIECES.
          </h2>
        </div>

        <a href="/lookbook" className="lookbook-link">
          Enter lookbook
          <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="lookbook-grid">
        {looks.map((look) => (
          <a
            href="/lookbook"
            className={`lookbook-item ${look.className}`}
            key={look.number}
          >
            <div className="lookbook-image">
              <img src={look.image} alt={look.title} />
            </div>

            <div className="lookbook-meta">
              <span>{look.number}</span>

              <div>
                <p>{look.subtitle}</p>
                <h3>{look.title}</h3>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default LookbookPreview;