import "./Features.css";
import { FaTruckFast } from "react-icons/fa6";
import { GiCheeseWedge, GiChefToque } from "react-icons/gi";

function Features() {
  return (
    <section className="features">
      <div className="section-title">
        <h2>Why Choose Pizza Hunt?</h2>
        <p>
          Crafted with passion and delivered with care.
        </p>
      </div>

      <div className="feature-container">

        {/* Fast Delivery */}
        <div className="feature-card delivery-card">
          <FaTruckFast className="feature-icon truck-icon" />

          <h3>Fast Delivery</h3>

          <p>
            Hot and fresh pizzas delivered to your doorstep
            within 30 minutes.
          </p>
        </div>

        {/* Fresh Ingredients */}
        <div className="feature-card cheese-card">
          <GiCheeseWedge className="feature-icon cheese-icon" />

          <h3>Fresh Ingredients</h3>

          <p>
            We use premium vegetables, rich cheese,
            and authentic seasonings in every pizza.
          </p>
        </div>

        {/* Expert Chefs */}
        <div className="feature-card chef-card">
          <GiChefToque className="feature-icon chef-icon" />

          <h3>Expert Chefs</h3>

          <p>
            Prepared by experienced chefs using
            signature recipes and techniques.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;