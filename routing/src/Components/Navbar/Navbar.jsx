import { Link } from "react-router-dom"
import "./Navbar.css"
function Navbar(){
    return (
   <div id="nav">
    <h2>Recpies</h2>
    <div id="nav_links">

    <Link to={"./Recipes"}>
    <span>RECPIES</span>
    </Link>
    <Link to={"./About"}>
    <span>ABOUT</span>
    </Link>
    <Link to={"./Contact"}>
    <span>CONTACT</span>
    </Link>

    
    </div>
   </div>
    )
}
export default Navbar