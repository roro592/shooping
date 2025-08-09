import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Signup from "./Signup";
import Addtocard from "./Addtocard";
import { CartProvider } from "./CartContext";

function Header() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Sighup" element={<Signup />} />
        <Route path="/addtocard" element={<Addtocard />} />
      </Routes>
    </CartProvider>
  );
}

export default Header;


