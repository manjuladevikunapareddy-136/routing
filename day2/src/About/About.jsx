// function About(){
//     return (
//     <h3>About</h3>
//     )
// }
// export default About
import "./About.css";
function About() {
  return (
    <div className="about-page">
      <h3 className="about-title">🍽️ About Us</h3>

      <p className="about-text">
        At <span>Delicious Bites</span>, we believe great food brings people
        together. Every dish we serve is prepared with fresh ingredients,
        authentic recipes, and a passion for flavor.
      </p>

      <p className="about-text">
        From quick bites to hearty meals, our menu is crafted to satisfy every
        craving. Whether you dine in, take away, or order online, we promise
        quality, taste, and happiness in every bite.
      </p>

      <div className="about-highlights">
        <div className="highlight">🌿 Fresh Ingredients</div>
        <div className="highlight">👨‍🍳 Expert Chefs</div>
        <div className="highlight">🚚 Fast Delivery</div>
        <div className="highlight">🧼 Hygienic Cooking</div>
      </div>
    </div>
  );
}

export default About;
