import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, Search, User, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Header: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-brand-dark text-white text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Phone size={16} />
            <a href="tel:281-224-6011" className="hover:text-brand-red transition-colors">Call us: 281-224-6011</a>
          </div>
          <div className="flex space-x-6">
            <Link to="/about" className="hover:text-brand-red transition-colors">About TSP</Link>
            <Link to="/contact" className="hover:text-brand-red transition-colors">Contact</Link>
            <Link to="/account" className="flex items-center space-x-1 hover:text-brand-red transition-colors">
              <User size={16} />
              <span>My Account</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button className="p-2 lg:hidden">
              <Menu size={24} />
            </button>
            <Link to="/" className="text-2xl font-bold tracking-tight text-brand-dark flex flex-col leading-none">
              <span className="text-brand-red uppercase">Texas Specialty</span>
              <span className="text-xl uppercase">Products</span>
            </Link>
          </div>

          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products by name, SKU, or category..."
                className="w-full px-4 py-2 border border-gray-300 rounded-l focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
              />
              <button className="absolute right-0 top-0 h-full px-6 bg-brand-dark text-white rounded-r hover:bg-brand-red transition-colors flex items-center justify-center">
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="flex items-center">
             <Link to="/cart" className="flex items-center space-x-2 bg-brand-gray px-4 py-2 rounded hover:bg-gray-200 transition-colors">
              <div className="relative">
                <ShoppingCart size={24} className="text-brand-dark" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="font-semibold hidden sm:inline">Your Cart</span>
            </Link>
          </div>
        </div>
      </div>

      <nav className="bg-brand-red text-white hidden lg:block">
        <div className="container mx-auto px-4">
          <ul className="flex space-x-8 text-sm font-semibold py-3 uppercase tracking-wider">
             <li>
              <Link to="/products" className="hover:text-brand-dark transition-colors flex items-center space-x-1">
                <Menu size={16} />
                <span>All Products</span>
              </Link>
            </li>
            <li><Link to="/products?category=air-brake-wheel" className="hover:text-brand-dark transition-colors">Air Brake & Wheel</Link></li>
            <li><Link to="/products?category=alignment-shims" className="hover:text-brand-dark transition-colors">Alignment Shims</Link></li>
            <li><Link to="/products?category=body-cabin" className="hover:text-brand-dark transition-colors">Body & Cabin</Link></li>
            <li><Link to="/products?category=cooling" className="hover:text-brand-dark transition-colors">Cooling</Link></li>
            <li><Link to="/products?category=exhaust" className="hover:text-brand-dark transition-colors">Exhaust</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};