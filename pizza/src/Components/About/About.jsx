import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-image">
        <img
          src="https://png.pngtree.com/thumb_back/fh260/background/20250417/pngtree-cheesy-pizza-slice-being-lifted-from-freshly-baked-pie-showcasing-gooey-image_17203271.jpg"
          alt="Pizza Chef"
        />
      </div>

      <div className="about-content">

        <span className="about-tag">
          🍕 ABOUT PIZZA HUNT
        </span>

        <h2>
          Crafted With Passion,
          Served With Love
        </h2>

        <p>
          At Pizza Hunt, we believe every pizza should
          be an experience. Our expert chefs use fresh
          ingredients, premium cheese, and handcrafted
          recipes to create unforgettable flavors.
        </p>

        <p>
          From classic cheese pizzas to signature
          paneer and chicken creations, every slice
          is prepared with quality and care.
        </p>

        <div className="about-stats">

          <div className="stat-box">
            <h3>10K+</h3>
            <span>Happy Customers</span>
          </div>

          <div className="stat-box">
            <h3>50+</h3>
            <span>Pizza Varieties</span>
          </div>

          <div className="stat-box">
            <h3>15+</h3>
            <span>Expert Chefs</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;