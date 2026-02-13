import Navbar from "./navbar"
import Home from "./home"
import Menu from "./menu"
import Services from "./services"
import Contact from "./contact"
function app(){
  let a="hello everyone"
  return(
    <div>
       <Navbar></Navbar>
       <Home></Home>
       <Menu></Menu>
       <Services></Services>
       <Contact></Contact>
      {/* <h2>This is my first react code </h2>
    <p>{a}</p> */}
    </div>
   
  )
}
export default app

