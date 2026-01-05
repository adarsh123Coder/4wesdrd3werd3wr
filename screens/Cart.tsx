
import React from 'react';
import { ShoppingCart, Minus, Plus, Home as HomeIcon } from 'lucide-react';
import * as ReactRouterDOM from 'react-router-dom';
import { CartItem } from '../types';
import { PRIMARY_COLOR, CURRENCY } from '../constants';

const { Link, useNavigate } = ReactRouterDOM as any;

interface CartProps {
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  total: number;
}

const Cart: React.FC<CartProps> = ({ cart, updateQuantity, total }) => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-500">
      <header className="px-6 pt-8 pb-4 flex justify-between items-center bg-white sticky top-0 z-10 border-b border-gray-50 shadow-sm">
        <div className="flex items-center gap-2">
          <ShoppingCart size={24} className="text-gray-800" />
          <h1 className="text-xl font-bold text-gray-900">Cart ({cart.length})</h1>
        </div>
        <Link to="/shop" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:text-green-600 transition-colors">
          <HomeIcon size={20} />
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-20">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart size={40} className="text-gray-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-[200px]">Looks like you haven't added anything yet.</p>
            <Link 
              to="/shop" 
              className="px-10 py-4 rounded-full text-black font-bold transition-all active:scale-95 shadow-lg shadow-green-50"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6 pb-40">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 animate-in slide-in-from-left-4 duration-300">
                <div className="w-24 h-24 bg-gray-100 rounded-3xl overflow-hidden flex-shrink-0 shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-lg truncate">{item.name}</h3>
                  <p className="text-sm text-green-600 font-bold mb-2">{CURRENCY}{item.price}</p>
                  
                  <div className="flex items-center bg-gray-50 rounded-full w-fit px-1 py-1 border border-gray-100">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 bg-white rounded-full shadow-sm hover:bg-gray-100 flex items-center justify-center transition-all"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 text-center font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 bg-white rounded-full shadow-sm hover:bg-gray-100 flex items-center justify-center transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="bg-white border-t border-gray-100 px-6 pt-6 pb-10 space-y-4 shadow-2xl">
          <div className="w-full py-5 px-6 rounded-3xl bg-gray-50 flex justify-between items-center">
            <span className="text-gray-500 font-bold uppercase tracking-wider text-xs">Subtotal</span>
            <span className="text-gray-900 font-black text-2xl">{CURRENCY}{total.toFixed(0)}</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full py-5 rounded-3xl font-bold text-black text-lg transition-all active:scale-95 hover:brightness-105 shadow-xl shadow-green-100"
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            Checkout Securely
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
