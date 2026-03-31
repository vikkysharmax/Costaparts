import React from 'react';
import { Link } from 'react-router-dom';
import { categories, featuredProducts } from '../data/mockData';
import { ArrowRight, Truck, ShieldCheck, Clock } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-brand-dark text-white rounded-lg overflow-hidden shadow-2xl">
        <div className="absolute inset-0">
           <img
            src="/images/hero-banner.jpg"
            alt="Heavy Duty Trucks"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 p-12 lg:p-24 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 uppercase tracking-tight leading-tight">
            Premium Truck Parts <br/>
            <span className="text-brand-red">For Professionals</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
            Texas Specialty Products delivers high-quality components for heavy-duty commercial vehicles. Built to last, designed for performance.
          </p>
          <div className="flex space-x-4">
             <Link to="/products" className="bg-brand-red text-white px-8 py-4 rounded font-bold hover:bg-red-700 transition-colors inline-flex items-center space-x-2">
              <span>Shop All Products</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center py-8">
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center">
          <Truck size={48} className="text-brand-red mb-4" />
          <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
          <p className="text-gray-600">Nationwide delivery on all orders. Keep your fleet moving.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center">
           <ShieldCheck size={48} className="text-brand-red mb-4" />
          <h3 className="text-xl font-bold mb-2">Quality Guarantee</h3>
          <p className="text-gray-600">Premium OEM and aftermarket parts backed by our warranty.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center">
          <Clock size={48} className="text-brand-red mb-4" />
          <h3 className="text-xl font-bold mb-2">Expert Support</h3>
          <p className="text-gray-600">Our knowledgeable team is ready to help you find the exact part.</p>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-end mb-8 border-b-2 border-brand-red pb-2">
          <h2 className="text-3xl font-bold uppercase tracking-wide text-brand-dark">Shop by Category</h2>
          <Link to="/products" className="text-brand-red font-semibold hover:underline flex items-center">
            View All <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-48 overflow-hidden bg-gray-100 flex items-center justify-center">
                 <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1581452140669-e58ebc07eb02?auto=format&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-red transition-colors">{category.name}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-end mb-8 border-b-2 border-brand-red pb-2">
          <h2 className="text-3xl font-bold uppercase tracking-wide text-brand-dark">Featured Products</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col group hover:shadow-lg transition-all">
              <Link to={`/product/${product.id}`} className="block relative h-48 mb-4 overflow-hidden rounded bg-white flex items-center justify-center">
                 {product.inStock && (
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
                    In Stock
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1581452140669-e58ebc07eb02?auto=format&fit=crop&q=80';
                  }}
                />
              </Link>
              <div className="flex flex-col flex-grow">
                <p className="text-xs text-gray-500 mb-1 font-mono">SKU: {product.sku}</p>
                <Link to={`/product/${product.id}`} className="text-brand-dark font-semibold leading-tight hover:text-brand-red transition-colors mb-2 line-clamp-2 flex-grow">
                  {product.name}
                </Link>
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                   <span className="text-xl font-bold text-brand-dark">${product.price.toFixed(2)}</span>
                   <Link to={`/product/${product.id}`} className="bg-brand-dark text-white px-3 py-1.5 rounded text-sm font-semibold hover:bg-brand-red transition-colors">
                     View Details
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};