import {Route,Routes} from "react-router-dom"
import About from "./pages/About/About"
import Contacts from "./pages/Contacts/Contacts"
import Navbar from "./Components/Navbar/Navbar"
// import {Link} from "react-router-dom"
import Home from "./pages/Home/Home"
import Recipes from "./Components/Recipes/Recipes"
import SingleRecipe from "./Components/SingleRecipe/SingleRecipe"

function App(){
  return(
<div>
  <Navbar></Navbar>
  <Routes >
  <Route path="/" element={<Home />}></Route>
  <Route path="/Recipes" element={<Recipes />}></Route>
   <Route path="/Recipes/:id" element={<SingleRecipe />}></Route>
  <Route path="/About" element={<About />}></Route>
  <Route path="/contact" element={<Contacts />}></Route>
  <Route></Route>
  </Routes>
</div>
  )
}
export default App
