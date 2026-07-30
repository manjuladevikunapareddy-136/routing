import "./Nav.css"
import {Link} from "react-router-dom"
const Nav = () => {
    return (
        <div className="navbar">
            <h2 className="logo">Project_MINI</h2>

            <div className="navlinks">
                <Link to="/Products">Products</Link>
                <Link to="/Recpies">Recipes</Link>
                <Link to="/Posts">Posts</Link>
            </div>
        </div>
    )
}

export default Nav
