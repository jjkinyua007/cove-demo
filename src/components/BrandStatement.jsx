import { ArrowDownRight } from "lucide-react";
import "./BrandStatement.css";

function BrandStatement() {
  return (
    <section className="brand-statement">
      <div className="brand-statement-top">
        <p>COVE / THE BRAND</p>

        <span>EST. 026</span>
      </div>

      <div className="statement-content">
        <h2>
          NO
          <span>RULES.</span>
        </h2>

        <h2 className="statement-offset">
          NO
          <span>UNIFORM.</span>
        </h2>

        <h2>
          JUST
          <span>COVE.</span>
        </h2>
      </div>

      <div className="statement-bottom">
        <p>
          Streetwear for people who move
          through the world their own way.
        </p>

        <div className="statement-mark">
          <ArrowDownRight size={22} />
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          <span>COVE</span>
          <i>•</i>
          <span>FIND YOUR SPACE</span>
          <i>•</i>
          <span>COVE</span>
          <i>•</i>
          <span>FIND YOUR SPACE</span>
          <i>•</i>
          <span>COVE</span>
          <i>•</i>
          <span>FIND YOUR SPACE</span>
          <i>•</i>
        </div>
      </div>
    </section>
  );
}

export default BrandStatement;