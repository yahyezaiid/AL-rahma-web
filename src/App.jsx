

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Facilities from "./pages/Facilities";
import Contact from "./pages/Contact ";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/Facilities" element={<Facilities/>} />
      <Route path="/products" element={<Products />} />
      <Route path="/Contact" element={<Contact/>} />
      <Route path="*" element={<NotFound />} />
      
    </Routes>
  );
}

export default App;