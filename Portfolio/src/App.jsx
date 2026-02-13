import Navbar from "./Navbar"
import Skills from "./Skills/Skills"
import Projects from "./Projects/Projects"
import Contact from "./Contact/Contact"
import "./App.css"
// import Components from "./Components/Components"
function App(){
  return(
    <div>
    <Navbar></Navbar>
    <Skills></Skills>
    <Projects></Projects>
    <Contact></Contact>
    {/* <Components></Components> */}
    </div>
  )
}
export default App