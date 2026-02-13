
// function Menu(){
//     return(
//         <h3>Menu</h3>
//     )
// }
// export default Menu
import "./Menu.css";

function Menu() {
  return (
    <div className="menu-page">
      <h3 className="menu-title">🍽️ Our Menu</h3>

      <div className="menu-container">
        <div className="menu-card">
          <h4>🍔 Classic Burger</h4>
          <p>Juicy grilled patty with cheese and fresh veggies</p>
          <span>₹199</span>
        </div>

        <div className="menu-card">
          <h4>🍕 Margherita Pizza</h4>
          <p>Stone-baked pizza with rich tomato sauce & cheese</p>
          <span>₹249</span>
        </div>

        <div className="menu-card">
          <h4>🌮 Street-Style Tacos</h4>
          <p>Bold flavors inspired by local street food</p>
          <span>₹179</span>
        </div>

        <div className="menu-card">
          <h4>🥗 Healthy Bowl</h4>
          <p>Fresh veggies, grains, and light dressing</p>
          <span>₹219</span>
        </div>

        <div className="menu-card">
          <h4>🍝 Alfredo Pasta</h4>
          <p>Creamy sauce with perfectly cooked pasta</p>
          <span>₹229</span>
        </div>

        <div className="menu-card">
          <h4>🍰 Chocolate Brownie</h4>
          <p>Rich, soft brownie served warm</p>
          <span>₹129</span>
        </div>
      </div>
    </div>
  );
}

export default Menu;
