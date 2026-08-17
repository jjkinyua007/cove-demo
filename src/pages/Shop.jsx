import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import Navbar from "../components/Navbar";
import "./Shop.css";

const categories = [
  "All",
  "T-Shirts",
  "Sweatpants",
  "Hoodies",
  "Headwear",
];

function Shop() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category === activeCategory
        );

  return (
    <>
      <Navbar />

      <main className="shop-page">

        {/* =====================================
            SHOP HERO
        ===================================== */}

        <section className="shop-header">
          <div className="shop-header-main">

            <p className="shop-label">
              COVE / SHOP
            </p>

            <h1>
              SHOP
              <span>THE</span>
              DROP.
            </h1>

          </div>

          <div className="shop-header-side">
            <p className="shop-intro">
              Everyday streetwear designed
              to become part of your rotation.
            </p>

            <span className="shop-season">
              COLLECTION / 026
            </span>
          </div>
        </section>

        {/* =====================================
            CONTROLS
        ===================================== */}

        <section className="shop-controls">

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() =>
                  setActiveCategory(category)
                }
              >
                {category}
              </button>
            ))}
          </div>

          <span className="product-count">
            {filteredProducts.length} PIECES
          </span>

        </section>

        {/* =====================================
            PRODUCT GRID
        ===================================== */}

        <section className="shop-grid">

          {filteredProducts.map(
            (product, index) => (

              <article
                className={`shop-product ${
                  index === 0
                    ? "shop-product-featured"
                    : ""
                }`}
                key={product.id}
              >

                <Link
                  to={`/product/${product.id}`}
                  className="shop-product-image"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    loading={
                      index < 2
                        ? "eager"
                        : "lazy"
                    }
                  />

                  <span className="shop-product-number">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <span className="shop-product-arrow">
                    <ArrowUpRight size={20} />
                  </span>

                  <span className="shop-product-category">
                    {product.category}
                  </span>

                </Link>

                <div className="shop-product-info">

                  <div>
                    <h2>
                      {product.name}
                    </h2>

                    <p>
                      {product.color}
                    </p>
                  </div>

                  <strong>
                    KES{" "}
                    {product.price.toLocaleString()}
                  </strong>

                </div>

              </article>
            )
          )}

        </section>

        {/* =====================================
            BOTTOM STATEMENT
        ===================================== */}

        <section className="shop-statement">

          <span>COVE / 026</span>

          <h2>
            BUILT FOR
            <strong>EVERYDAY.</strong>
          </h2>

          <p>
            Pieces designed to move with you.
            No unnecessary noise.
          </p>

        </section>

      </main>
    </>
  );
}

export default Shop;