import "./navbar.css"
import "./home"
function Navbar(){
    return(
        <div id="navbar">
            <nav>
                <h2>Recipes<i class="fa-solid fa-utensils"></i></h2>
                <div id="nav_links">
                <a href="">HOME</a>
                <a href="">MENU</a>
                <a href="">SERVICES</a>
                <a href="">CONTACT US</a>
                </div>
            </nav>
        </div>
    )
}
export default Navbar