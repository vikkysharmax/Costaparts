import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products, categories } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { ShoppingCart, CheckCircle, ChevronRight, Share2, Heart, AlertCircle } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = products.find(p => p.id === id);
  const category = product ? categories.find(c => c.id === product.categoryId) : null;

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg shadow-sm border border-gray-200">
        <AlertCircle size={48} className="text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-brand-dark mb-4 uppercase tracking-wide">Product Not Found</h2>
        <button
          onClick={() => navigate('/products')}
          className="bg-brand-red text-white px-6 py-2 rounded font-semibold hover:bg-red-700 transition-colors"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 px-8 py-4 border-b border-gray-200 text-sm text-gray-500 flex items-center space-x-2">
        <Link to="/" className="hover:text-brand-red transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-brand-red transition-colors">Products</Link>
        <ChevronRight size={14} />
        {category && (
          <>
            <Link to={`/products?category=${category.id}`} className="hover:text-brand-red transition-colors">{category.name}</Link>
            <ChevronRight size={14} />
          </>
        )}
        <span className="text-brand-dark font-semibold truncate max-w-xs">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-8 lg:p-12">
        {/* Product Image */}
        <div className="bg-gray-50 rounded-lg p-8 flex items-center justify-center border border-gray-100 min-h-[400px]">
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full max-h-[500px] object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1581452140669-e58ebc07eb02?auto=format&fit=crop&q=80';
            }}
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6 pb-6 border-b border-gray-100">
            <h1 className="text-3xl lg:text-4xl font-extrabold text-brand-dark mb-2 tracking-tight leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center justify-between mb-4">
               <p className="text-sm font-mono text-gray-500 bg-gray-100 px-3 py-1 rounded inline-block">
                SKU: <span className="font-bold text-brand-dark">{product.sku}</span>
              </p>
               {product.inStock ? (
                <span className="flex items-center text-green-600 font-semibold text-sm bg-green-50 px-3 py-1 rounded-full border border-green-200">
                  <CheckCircle size={16} className="mr-1" /> In Stock
                </span>
              ) : (
                <span className="text-red-500 font-semibold text-sm bg-red-50 px-3 py-1 rounded-full border border-red-200">
                  Out of Stock
                </span>
              )}
            </div>
            <p className="text-4xl font-bold text-brand-dark mt-4 mb-6 tracking-tight">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="font-bold text-brand-dark uppercase tracking-wider mb-4 border-l-4 border-brand-red pl-3">
              Features & Specifications
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              {product.features.map((feature, idx) => (
                <li key={idx} className="pl-2">{feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-6 border-t border-gray-100">
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded overflow-hidden h-12">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 bg-gray-50 hover:bg-gray-100 text-brand-dark font-bold transition-colors h-full flex items-center border-r border-gray-300"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center font-bold focus:outline-none focus:ring-1 focus:ring-brand-red h-full bg-white text-lg"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 bg-gray-50 hover:bg-gray-100 text-brand-dark font-bold transition-colors h-full flex items-center border-l border-gray-300"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-grow flex items-center justify-center space-x-2 h-12 px-8 rounded font-bold uppercase tracking-wider transition-all duration-200 ${
                  !product.inStock
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : added
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-brand-red text-white hover:bg-red-700 hover:shadow-lg'
                }`}
              >
                {added ? (
                  <>
                    <CheckCircle size={20} />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex space-x-6 text-sm">
               <button className="flex items-center text-gray-500 hover:text-brand-red transition-colors font-semibold">
                <Heart size={18} className="mr-2" /> Add to Lists
               </button>
               <button className="flex items-center text-gray-500 hover:text-brand-dark transition-colors font-semibold">
                <Share2 size={18} className="mr-2" /> Share
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};