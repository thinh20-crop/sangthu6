import GioiThieu from "./pages/About";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Home";
import Detail from "./pages/Detail";
import SanPham from "./pages/SanPham";
import Cart from "./pages/Cart";
  


export default function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route exact path="*" element={<Index />} />
        <Route exact path="/index" element={<Index />} />
        <Route path="/lienhe" element={<h1>Contact</h1>} />
        <Route exact path="/sanpham" element={<SanPham />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route exact path="/giohang" element={<Cart />} />
        
      </Routes>

      <Footer />
    </Router>
  );
}