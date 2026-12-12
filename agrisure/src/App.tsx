import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home  from "./pages/Home";
import Fertilizers from "./pages/Fertilizers";
import Crops from "./pages/Crops";
import Product from "./pages/Product";
import About from "./pages/About";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/crops" element={<Crops/>}/>
          <Route path="/fertilizers" element={<Fertilizers/>}></Route>
          <Route path="/agriProduct" element={<Product/>} />
          <Route path="/About" element={<About/>}/>
        </Routes>
        
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;