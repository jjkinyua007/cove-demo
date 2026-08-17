import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import "./Lookbook.css";

gsap.registerPlugin(ScrollTrigger);

const looks = [
  {
    number: "01",
    collection: "CORE",
    title: "ESSENTIAL",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "02",
    collection: "AFTER DARK",
    title: "NIGHT SHIFT",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "03",
    collection: "RAW / 026",
    title: "RAW FORM",
    image:
      "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "04",
    collection: "CORE",
    title: "EVERYDAY",
    image:
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1400&q=90",
  },
  {
    number: "05",
    collection: "AFTER DARK",
    title: "LOW LIGHT",
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1400&q=90",
  },
];

function Lookbook() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      // Hero entrance
      gsap.from(".lookbook-label", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".lookbook-hero h1", {
        opacity: 0,
        y: 70,
        duration: 1,
        delay: 0.1,
        ease: "power4.out",
      });

      gsap.from(".lookbook-hero > p", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.35,
        ease: "power3.out",
      });

      // Lookbook image reveals
      gsap.utils.toArray(".lookbook-item").forEach((item) => {
        const image = item.querySelector("img");
        const overlay = item.querySelector(
          ".lookbook-image-overlay"
        );
        const title = item.querySelector(
          ".lookbook-image-title"
        );
        const number = item.querySelector(
          ".lookbook-number"
        );
        const arrow = item.querySelector(
          ".lookbook-arrow"
        );

        gsap.from(item, {
          opacity: 0,
          y: 80,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });

        gsap.from(image, {
          scale: 1.12,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });

        gsap.from([number, arrow, title], {
          opacity: 0,
          y: 20,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 75%",
            once: true,
          },
        });

        // Very subtle image parallax
        gsap.to(image, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Keep overlay referenced so GSAP knows the element
        if (overlay) {
          gsap.set(overlay, {
            opacity: 1,
          });
        }
      });

      // Final statement reveal
      gsap.from(".lookbook-statement > p", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".lookbook-statement",
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".lookbook-statement h2", {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".lookbook-statement",
          start: "top 70%",
          once: true,
        },
      });

      gsap.from(".lookbook-statement a", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        delay: 0.25,
        scrollTrigger: {
          trigger: ".lookbook-statement",
          start: "top 65%",
          once: true,
        },
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <Navbar />

      <main
        className="lookbook-page"
        ref={pageRef}
      >
        <section className="lookbook-hero">
          <div className="lookbook-label">
            <span>COVE / LOOKBOOK</span>
            <span>026</span>
          </div>

          <h1>
            VISUAL
            <span>LANGUAGE.</span>
          </h1>

          <p>
            A collection of silhouettes,
            textures and spaces that define COVE.
          </p>
        </section>

        <section className="lookbook-grid">
          {looks.map((look, index) => (
            <article
              className={`lookbook-item lookbook-item-${
                index + 1
              }`}
              key={look.number}
            >
              <div className="lookbook-image">
                <img
                  src={look.image}
                  alt={look.title}
                  loading={
                    index === 0 ? "eager" : "lazy"
                  }
                />

                <div className="lookbook-image-overlay" />

                <div className="lookbook-number">
                  {look.number}
                </div>

                <div className="lookbook-arrow">
                  <ArrowUpRight
                    size={20}
                  />
                </div>

                <div className="lookbook-image-title">
                  <span>{look.collection}</span>
                  <strong>{look.title}</strong>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="lookbook-statement">
          <p>COVE / VISUAL LANGUAGE</p>

          <h2>
            WEAR
            <span>THE SPACE.</span>
          </h2>

          <a href="/shop">
            SHOP THE COLLECTION
            <ArrowUpRight size={19} />
          </a>
        </section>
      </main>
    </>
  );
}

export default Lookbook;