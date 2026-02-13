import Navbar from "./Navbar"
import Menu from "./Menu/Menu"
import Home from "./Home/Home"
import Services from "./Services/Services"
import About from "./About/About"
function App(){
  return(
    <div>
      <Navbar></Navbar>
      <Menu></Menu>
      <Home></Home>
      <Services></Services>
      <About></About>
    </div>

  )
}
export default App