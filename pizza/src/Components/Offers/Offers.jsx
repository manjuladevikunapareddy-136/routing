import "./Offers.css";

function Offers() {
  return (
    <section className="offers">

      <div className="offers-heading">
        <h2>Hot Deals & Offers</h2>
        <p>
          Grab our limited-time pizza deals before they're gone.
        </p>
      </div>

      <div className="offers-container">

        <div className="offer-card offer-one">

          <span className="offer-badge">
            🔥 BEST SELLER
          </span>

          <h3>Buy 1 Get 1 Free</h3>

          <p>
            Order any large pizza and get
            another pizza absolutely free.
          </p>

          <button>
            Claim Offer
          </button>

        </div>

        <div className="offer-card offer-two">

          <span className="offer-badge">
            🧀 CHEESE FEST
          </span>

          <h3>Buy 2 Get 1 Free</h3>

          <p>
            Get a FREE Cheese Paneer Pizza
            when you order any two pizzas.
          </p>

          <button>
            Grab Deal
          </button>

        </div>

      </div>

    </section>
  );
}

export default Offers;