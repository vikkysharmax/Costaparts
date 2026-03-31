import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, CreditCard, ShieldCheck, ShoppingCart } from 'lucide-react';

export const Cart: React.FC = () => {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center max-w-2xl mx-auto my-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
           <ShoppingCart size={48} />
        </div>
        <h2 className="text-3xl font-extrabold text-brand-dark mb-4 uppercase tracking-wide">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8 text-lg">Looks like you haven't added any items to your cart yet.</p>
        <Link
          to="/products"
          className="inline-flex items-center space-x-2 bg-brand-red text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition-colors uppercase tracking-wider"
        >
          <ArrowLeft size={20} />
          <span>Continue Shopping</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
        <h1 className="text-2xl font-bold uppercase tracking-wide text-brand-dark">Shopping Cart</h1>
        <span className="text-gray-500 font-semibold">{items.length} Items</span>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b-2 border-brand-red text-sm font-bold text-brand-dark uppercase tracking-wider">
               <div className="col-span-6">Product</div>
               <div className="col-span-2 text-center">Price</div>
               <div className="col-span-2 text-center">Qty</div>
               <div className="col-span-2 text-right">Total</div>
            </div>

            <ul className="divide-y divide-gray-100">
              {items.map((item) => (
                <li key={item.product.id} className="py-6 flex flex-col md:grid md:grid-cols-12 md:gap-4 md:items-center">
                  <div className="flex items-center col-span-6 mb-4 md:mb-0 group">
                    <Link to={`/product/${item.product.id}`} className="w-24 h-24 flex-shrink-0 border border-gray-200 rounded p-2 mr-4 bg-white flex items-center justify-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1581452140669-e58ebc07eb02?auto=format&fit=crop&q=80';
                        }}
                      />
                    </Link>
                    <div className="flex flex-col">
                      <p className="text-xs text-gray-500 mb-1 font-mono">SKU: {item.product.sku}</p>
                      <Link to={`/product/${item.product.id}`} className="font-semibold text-brand-dark hover:text-brand-red transition-colors text-lg leading-tight line-clamp-2">
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-red-500 hover:text-red-700 text-sm mt-2 flex items-center transition-colors font-medium w-fit"
                      >
                        <Trash2 size={16} className="mr-1" /> Remove
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 text-center font-bold text-gray-600 mb-2 md:mb-0">
                    <span className="md:hidden text-gray-400 mr-2 font-normal">Price:</span>
                    ${item.product.price.toFixed(2)}
                  </div>

                  <div className="col-span-2 flex justify-center items-center mb-2 md:mb-0">
                     <span className="md:hidden text-gray-400 mr-2 font-normal">Qty:</span>
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-brand-dark font-bold transition-colors border-r border-gray-300"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                        className="w-12 text-center font-bold focus:outline-none focus:ring-1 focus:ring-brand-red py-1 bg-white"
                      />
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-brand-dark font-bold transition-colors border-l border-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 text-right font-bold text-brand-dark text-lg">
                    <span className="md:hidden text-gray-400 mr-2 font-normal">Total:</span>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-8 sticky top-24">
              <h2 className="text-xl font-bold uppercase tracking-wider text-brand-dark border-b-2 border-brand-red pb-4 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 text-gray-600 border-b border-gray-200 pb-6 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-brand-dark">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Estimate</span>
                  <span className="font-semibold text-brand-dark">Calculated at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax Estimate</span>
                  <span className="font-semibold text-brand-dark">Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-bold text-brand-dark uppercase tracking-wider">Total</span>
                <span className="text-3xl font-extrabold text-brand-dark">${totalPrice.toFixed(2)}</span>
              </div>

              <button
                onClick={() => alert('Checkout functionality would be implemented here.')}
                className="w-full bg-brand-red text-white py-4 rounded font-bold hover:bg-red-700 transition-colors uppercase tracking-wider flex items-center justify-center space-x-2 mb-4"
              >
                <CreditCard size={20} />
                <span>Proceed to Checkout</span>
              </button>

              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 font-medium">
                <ShieldCheck size={16} className="text-green-600" />
                <span>Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};