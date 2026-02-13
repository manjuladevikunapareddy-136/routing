import "./Home.css"
function Home(){
    return(
        <div className="home">
            <h2>Home</h2>
        <h3 className="home-title">Welcome!!!Delicious Food, Made With Love</h3>
        <img className="home-image" src="https://images.pexels.com/photos/34159109/pexels-photo-34159109.jpeg" alt="" height="400px" width="400px"/>
        <div className="menu-list">🍔 Classic Burgers – Juicy, flavorful, and grilled to perfection

🍕 Stone-Baked Pizzas – Crispy crust, rich sauce, premium toppings

🌮 Street-Style Specials – Bold flavors inspired by local favorites

🥗 Healthy Bowls – Fresh, light, and full of goodness</div>
       </div>
    )
}
export default Home