
// import Nav from "./Comp/Nav/Navbar"
// import Products from "./Comp/Products/Products"
// import Recpie from "./Comp/Recpies/Recpie"
// import Posts from "./Comp/Posts/Posts"
// import {Route,Routes} from "react-router-dom"
// const App=()=>{
//     return(
//         <div>
//             <Nav />
//             <Routes>
//                 <Route path="/Products" element={<Products />}></Route>
//                 <Route path="/Recipe" element={<Recpie/>}></Route>
//                 <Route path="/Posts" element={<Posts />}></Route>
//             </Routes>
//         </div>
//     )
// }
// export default App
import Nav from "./Comp/Nav/Navbar"
import Products from "./Comp/Products/Products"
import Recpies from "./Comp/Recpies/Recpies"
import Posts from "./Comp/Posts/Posts"
import { Route, Routes } from "react-router-dom"

const App = () => {
    return (
        <div>
            <Nav />
            <Routes>
                <Route path="/" element={<Products />} />
                <Route path="/Products" element={<Products />} />
                <Route path="/Recpies" element={<Recpies />} />
                <Route path="/Posts" element={<Posts />} />
            </Routes>
        </div>
    )
}

export default App
