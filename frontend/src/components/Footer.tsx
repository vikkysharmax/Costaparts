import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-wider">Texas Specialty Products</h3>
            <p className="text-sm mb-4 leading-relaxed">
              Premium truck parts and accessories for professionals. Delivering quality components for heavy-duty commercial vehicles.
            </p>
            <div className="text-sm space-y-2 mt-6">
              <p className="flex items-center space-x-2">
                <span className="font-semibold text-white w-20">Address:</span>
                <span>3337 Rauch St.<br/>Houston, Texas 77029</span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="font-semibold text-white w-20">Phone:</span>
                <a href="tel:281-224-6011" className="hover:text-brand-red transition-colors">281-224-6011</a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-brand-red transition-colors">About TSP</Link></li>
              <li><Link to="/products" className="hover:text-brand-red transition-colors">Product List</Link></li>
              <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact Us</Link></li>
              <li><Link to="/account" className="hover:text-brand-red transition-colors">My Account</Link></li>
              <li><Link to="/shipping" className="hover:text-brand-red transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" className="hover:text-brand-red transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-red transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-4 uppercase tracking-wider">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to receive updates on new products and special offers.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-l text-white focus:outline-none focus:border-brand-red"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-brand-red text-white font-semibold rounded-r hover:bg-red-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-center">
          <p>© {new Date().getFullYear()} Texas Specialty Products. All Rights Reserved.</p>
          <p className="mt-2 text-xs text-gray-500 max-w-4xl mx-auto">
            All content is property of Texas Steel Products Inc. DBA Texas Specialty Products, and may not be reproduced or redistributed in any form. Any reference to OEM names or OEM part numbers is for identification purposes only. All products from Texas Steel Products Inc. are intended for use by professional installers only.
          </p>
        </div>
      </div>
    </footer>
  );
};