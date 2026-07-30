import { Routes, Route } from "react-router-dom";
import Nav from "./comp/Navbar/Nav.jsx";
import Login from "./comp/login.jsx";
import Register from "./comp/register.jsx";


// Simple Home component
function Home() {
  return <h2>Home Page</h2>;
}

function App() {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;