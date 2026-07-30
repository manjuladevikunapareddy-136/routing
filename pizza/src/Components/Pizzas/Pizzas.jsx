import "./Pizzas.css";
import { FaHeart, FaStar } from "react-icons/fa";

function Pizzas({ addToCart}) {
  const pizzas = [
    {
      name: "Cheese Pizza",
      image:
        "https://static.vecteezy.com/system/resources/thumbnails/027/808/990/small/delicious-pizza-composed-with-mozzarella-cheese-american-cheese-meat-red-sauce-with-three-difference-cheese-as-toppings-photo.jpg",
      description:
        "Loaded with extra mozzarella and rich cheese flavor.",
      price: "₹299",
      tag: "Best Seller",
      category: "Cheesy",
    },
    {
      name: "Corn Pizza",
      image:
        "https://img.freepik.com/premium-photo/pizza-children-cream-base-with-chicken-fillet-tomatoes-corn-mozzarella-cheese-black-background_130265-13631.jpg",
      description:
        "Sweet corn with creamy cheese and crispy crust.",
      price: "₹349",
      tag: "Popular",
      category: "Veg",
    },
    {
      name: "Chicken Paneer Tikka",
      image:
        "https://t3.ftcdn.net/jpg/15/95/49/46/360_F_1595494671_ypBSuo2QAfybWm9f9MNVFLNNMKK55kpF.jpg",
      description:
        "Delicious fusion of chicken, paneer and tikka spices.",
      price: "₹499",
      tag: "Spicy",
      category: "Non-Veg",
    },
  ];

  return (
    <section id="pizzas" className="popular-pizzas">
      <div className="menu-heading">
        <h2>Our Popular Pizzas</h2>
        <p>Freshly baked and loaded with premium toppings.</p>
      </div>

      <div className="pizza-container">
        {pizzas.map((pizza, index) => (
          <div className="pizza-card" key={index}>
            <div className="image-wrapper">
              <img src={pizza.image} alt={pizza.name} />

              <span className="badge">{pizza.tag}</span>

              <button className="favorite-btn">
                <FaHeart />
              </button>
            </div>

            <div className="pizza-content">
              <div className="pizza-header">
                <h3>{pizza.name}</h3>
                <span className="category-tag">
                  {pizza.category}
                </span>
              </div>

              <div className="rating">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <span>(4.9)</span>
              </div>

              <p>{pizza.description}</p>

              <div className="card-footer">
                <span className="price">{pizza.price}</span>

                <button onClick={() => addToCart(pizza)} className="order-btn">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pizzas;