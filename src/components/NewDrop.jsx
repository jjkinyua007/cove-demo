import { ArrowUpRight } from "lucide-react";
import "./NewDrop.css";

const products = [
  {
    name: "Core Oversized Tee",
    category: "T-Shirts",
    price: "KES 3,500",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=90",
  },
  {
    name: "Everyday Sweatpant",
    category: "Sweatpants",
    price: "KES 5,500",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=90",
  },
  {
    name: "Signature Hoodie",
    category: "Hoodies",
    price: "KES 7,500",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=90",
  },
];

function NewDrop() {
  return (
    <section className="new-drop">
      <div className="new-drop-intro">
        <div>
          <p className="section-label">COVE / 026</p>

          <h2>
            THE
            <span>NEW</span>
            DROP.
          </h2>
        </div>

        <div className="new-drop-copy">
          <p>
            Everyday pieces designed for movement,
            individuality and whatever comes next.
          </p>

          <a href="/shop" className="view-all">
            View all
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="products-grid">
        {products.map((product, index) => (
          <article
            className={`drop-card drop-card-${index + 1}`}
            key={product.name}
          >
            <a href="/shop" className="product-image">
              <img src={product.image} alt={product.name} />

              <span className="product-arrow">
                <ArrowUpRight size={20} />
              </span>
            </a>

            <div className="product-info">
              <div>
                <h3>{product.name}</h3>
                <p>{product.category}</p>
              </div>

              <strong>{product.price}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NewDrop;