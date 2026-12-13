import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Fertilizers from "./pages/Fertilizers";
import Crops from "./pages/Crops";
import Product from "./pages/Product";
import About from "./pages/About";

import VarietyDetails from "./pages/VarietyDetails";
import CropDetails from "./pages/CropDetails";
import FertilizerDetails from "./pages/FertilizerDetails";
import ProductDetails from "./pages/ProductDetails";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crops" element={<Crops />} />
          <Route path="/fertilizers" element={<Fertilizers />} />
          <Route path="/agriProduct" element={<Product />} />
          <Route path="/about" element={<About />} />

          <Route path="/varieties/:varietyId" element={<VarietyDetails />} />
          <Route path="/crops/:cropId" element={<CropDetails />} />
          <Route path="/fertilizers/:fertilizerId" element={<FertilizerDetails />} />
          <Route path="/products/:productId" element={<ProductDetails />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;