import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import Navbar from "../components/Navbar";
import "./Product.css";

function Product() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <>
        <Navbar />

        <main className="product-not-found">
          <p>COVE / 404</p>

          <h1>
            PRODUCT
            <br />
            NOT FOUND.
          </h1>

          <Link to="/shop">
            RETURN TO SHOP
          </Link>
        </main>
      </>
    );
  }

  const sizes = ["S", "M", "L", "XL"];


  return (
    <>
      <Navbar />

      <main className="product-page">

        <div className="product-back">
          <Link to="/shop">
            <ArrowLeft size={16} />
            BACK TO SHOP
          </Link>
        </div>

        <section className="product-layout">

          <div className="product-gallery">

            <div className="product-main-image">

              <img
                src={product.image}
                alt={product.name}
              />

              <span>
                COVE / {product.category}
              </span>

              <div className="product-image-number">
                01
              </div>

            </div>

            <div className="product-gallery-note">
              <span>01 / 01</span>
              <span>PRODUCT VIEW</span>
            </div>

          </div>

          <div className="product-details">

            <p className="product-category">
              {product.category}
            </p>

            <h1>{product.name}</h1>

            <div className="product-price">
              KES {product.price.toLocaleString()}
            </div>

            <div className="product-divider" />

            <p className="product-description">
              Designed for everyday movement.
              A relaxed COVE silhouette with a
              clean streetwear finish.
            </p>

            {/* SIZE */}

            <div className="product-option">

              <div className="option-header">
                <span>SIZE</span>
                <span>SELECT SIZE</span>
              </div>

              <div className="size-list">

                {sizes.map((size) => (
                  <button
                    key={size}
                    className={
                      selectedSize === size
                        ? "size-button active"
                        : "size-button"
                    }
                    onClick={() =>
                      setSelectedSize(size)
                    }
                  >
                    {size}
                  </button>
                ))}

              </div>

            </div>

            {/* COLOUR */}

            <div className="product-option">

              <div className="option-header">
                <span>COLOUR</span>
                <span>{product.color}</span>
              </div>

              <div className="colour-option">
                <span />
                {product.color}
              </div>

            </div>

            {/* PURCHASE */}

            <div className="product-purchase">

              <div className="quantity-control">

                <button
                  onClick={() =>
                    setQuantity(
                      Math.max(
                        1,
                        quantity - 1
                      )
                    )
                  }
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() =>
                    setQuantity(
                      quantity + 1
                    )
                  }
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>

              </div>

              <button className="add-to-bag">

                <ShoppingBag size={17} />

                ADD TO BAG

                <ArrowUpRight size={16} />

              </button>

            </div>

            {/* PRODUCT INFORMATION */}

            <div className="product-info">

              <details open>
                <summary>
                  PRODUCT DETAILS
                </summary>

                <p>
                  Relaxed streetwear
                  silhouette. Designed with
                  comfort and everyday wear
                  in mind.
                </p>
              </details>

              <details>
                <summary>
                  SHIPPING
                </summary>

                <p>
                  Delivery information will
                  be added when the COVE store
                  is connected to the brand's
                  actual ordering system.
                </p>
              </details>

              <details>
                <summary>
                  CARE
                </summary>

                <p>
                  Follow the care instructions
                  supplied with the final COVE
                  garment.
                </p>
              </details>

            </div>

          </div>

        </section>

        {/* RELATED PRODUCTS */}

      </main>
    </>
  );
}

export default Product;