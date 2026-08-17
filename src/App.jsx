import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import NewDrop from "./components/NewDrop";
import CollectionsPreview from "./components/CollectionsPreview";
import Cove3D from "./components/Cove3D";
import LookbookPreview from "./components/LookbookPreview";
import BrandStatement from "./components/BrandStatement";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Lookbook from "./pages/Lookbook";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <NewDrop />
        <CollectionsPreview />
        <Cove3D />
        <LookbookPreview />
        <BrandStatement />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/lookbook" element={<Lookbook />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;