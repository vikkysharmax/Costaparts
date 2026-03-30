import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products, categories } from '../data/mockData';
import { Filter, ChevronDown, Check } from 'lucide-react';

export const Catalog: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');

  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (categoryFilter) {
      setFilteredProducts(products.filter(p => p.categoryId === categoryFilter));
    } else {
      setFilteredProducts(products);
    }
  }, [categoryFilter]);

  const handleCategoryChange = (categoryId: string | null) => {
    if (categoryId) {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-24">
          <div className="flex items-center space-x-2 mb-6 border-b border-gray-100 pb-4">
            <Filter size={20} className="text-brand-red" />
            <h2 className="text-lg font-bold uppercase tracking-wider text-brand-dark">Filters</h2>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-brand-dark mb-3 flex items-center justify-between">
              Categories <ChevronDown size={16} />
            </h3>
            <ul className="space-y-2">
               <li>
                <button
                  onClick={() => handleCategoryChange(null)}
                  className={`flex items-center w-full text-left text-sm ${!categoryFilter ? 'font-bold text-brand-red' : 'text-gray-600 hover:text-brand-dark'}`}
                >
                  <span className="flex-grow">All Products</span>
                  {!categoryFilter && <Check size={14} className="text-brand-red" />}
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`flex items-center w-full text-left text-sm ${categoryFilter === cat.id ? 'font-bold text-brand-red' : 'text-gray-600 hover:text-brand-dark'}`}
                  >
                    <span className="flex-grow">{cat.name}</span>
                     {categoryFilter === cat.id && <Check size={14} className="text-brand-red" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-brand-dark uppercase tracking-wide">
            {categoryFilter
              ? categories.find(c => c.id === categoryFilter)?.name || 'Products'
              : 'All Products'}
          </h1>
          <span className="text-gray-500 text-sm">{filteredProducts.length} Results</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-lg shadow-sm border border-gray-200">
             <p className="text-gray-500 text-lg">No products found for this category.</p>
             <button onClick={() => handleCategoryChange(null)} className="mt-4 text-brand-red font-semibold hover:underline">
               Clear Filters
             </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col group hover:shadow-lg transition-all">
                <Link to={`/product/${product.id}`} className="block relative h-48 mb-4 overflow-hidden rounded bg-gray-50 flex items-center justify-center">
                  {product.inStock && (
                    <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
                      In Stock
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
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
        )}
      </div>
    </div>
  );
};