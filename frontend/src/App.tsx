import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CartProvider } from './context/CartContext';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';

function App() {
  return (
    <Router>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            {/* Fallback routes for footer links */}
            <Route path="*" element={<div className="py-20 text-center"><h1 className="text-3xl font-bold mb-4 uppercase text-brand-dark">Page Not Found</h1><p className="text-gray-600">This section is currently under construction.</p></div>} />
          </Routes>
        </Layout>
      </CartProvider>
    </Router>
  );
}

export default App;