import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="tag">
          🔥 India's Favourite Pizza Destination
        </span>

        <h1>
          PIZZA <span>HUNT</span>
        </h1>

        <p>
          Freshly baked pizzas loaded with premium ingredients,
          crafted by expert chefs and delivered hot to your doorstep.
        </p>

        <a href="Pizzas" className="hero-btn">
          Order Now
        </a>
      </div>

      <div className="hero-right">
        <img
          src="https://marketplace.canva.com/U_6i0/MAG77TU_6i0/1/tl/canva-overhead-shot-of-pepperoni-pizza-with-mushrooms-MAG77TU_6i0.png"
          alt="Pizza"
        />
      </div>
    </section>
  );
}

export default Hero;