
import React from 'react';
import { ShoppingCart, Search } from 'lucide-react';
import * as ReactRouterDOM from 'react-router-dom';
import { Product } from '../types';
import { PRIMARY_COLOR, CURRENCY } from '../constants';
import BottomNav from '../components/BottomNav';

const { Link } = ReactRouterDOM as any;

interface HomeProps {
  products: Product[];
  cartCount: number;
}

const Home: React.FC<HomeProps> = ({ products, cartCount }) => {
  return (
    <div className="flex-1 flex flex-col pb-32 animate-in fade-in duration-500">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">Grocer</h1>
        <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ShoppingCart size={24} className="text-gray-800" />
          {cartCount > 0 && (
            <span 
              className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center text-[10px] font-bold text-white rounded-full"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              {cartCount}
            </span>
          )}
        </Link>
      </header>

      {/* Search Proxy */}
      <div className="px-6 mb-8">
        <Link to="/search" className="block relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <div className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm text-gray-400">
            Search for products
          </div>
        </Link>
      </div>

      {/* Featured Products */}
      <section className="px-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Fresh Arrivals</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {products.map((product) => (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`}
              className="group animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="aspect-square rounded-3xl overflow-hidden mb-3 bg-gray-100 shadow-sm group-hover:shadow-md transition-shadow">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="font-semibold text-gray-900 leading-tight">{product.name}</h3>
              <p className="text-sm font-bold text-green-600 mt-1">
                {CURRENCY}{product.price.toFixed(0)}/{product.unit}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* View Cart Sticky Button */}
      {cartCount > 0 && (
        <div className="fixed bottom-24 left-0 right-0 max-w-md mx-auto px-6 z-40">
          <Link 
            to="/cart"
            className="w-full py-4 flex items-center justify-center gap-3 rounded-2xl shadow-xl hover:brightness-105 active:scale-95 transition-all text-black font-bold"
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            <ShoppingCart size={20} />
            <span>View Cart ({cartCount})</span>
          </Link>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default Home;
