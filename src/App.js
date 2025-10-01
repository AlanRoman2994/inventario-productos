import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Importación de componentes
import AppNavbar from "./components/Navbar";
import Footer from "./components/Footer";

// Importación de páginas
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import ProductFormPage from "./pages/ProductForm";

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Navbar */}
        <AppNavbar />

        {/* Contenido principal */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crear" element={<ProductFormPage />} />
            <Route path="/editar/:id" element={<ProductFormPage />} />
            <Route path="/detalle/:id" element={<ProductDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
