
import React, { useState } from 'react';
import { Product } from '../types';
import * as ReactRouterDOM from 'react-router-dom';
import { Search as SearchIcon, X, Home as HomeIcon } from 'lucide-react';
import { CURRENCY } from '../constants';
import BottomNav from '../components/BottomNav';

const { Link } = ReactRouterDOM as any;

const Search: React.FC<{ products: Product[] }> = ({ products }) => {
  const [query, setQuery] = useState('');
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col pb-32 animate-in fade-in duration-500 bg-white">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-white z-10 border-b border-gray-50">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-xl font-bold text-gray-900">Search</h1>
          <Link to="/shop" className="p-2 ml-auto bg-gray-50 rounded-full text-gray-600 hover:text-green-600 transition-colors">
            <HomeIcon size={18} />
          </Link>
        </div>
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            autoFocus
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you looking for?"
            className="w-full bg-gray-100 border-none rounded-2xl py-4 pl-12 pr-12 text-sm focus:ring-2 focus:ring-green-100 transition-all outline-none text-black font-bold"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 bg-gray-200 rounded-full text-gray-500 hover:bg-gray-300 transition-colors"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </header>

      <div className="px-6 pt-4 flex-1 overflow-y-auto">
        {query ? (
          <div className="space-y-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <Link 
                  key={product.id} 
                  to={`/product/${product.id}`}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-[24px] hover:bg-green-50 transition-colors border border-transparent hover:border-green-100"
                >
                  <div className="w-16 h-16 bg-white rounded-2xl overflow-hidden shadow-sm">
                    <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{product.name}</h3>
                    <p className="text-sm font-black text-green-600">{CURRENCY}{product.price}</p>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 font-bold">Oops! No match for "{query}"</p>
                <p className="text-xs text-gray-300 mt-1 uppercase tracking-widest font-bold">Try something else</p>
              </div>
            )}
          </div>
        ) : (
          <div className="py-6">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 px-2">Popular Searches</h2>
            <div className="flex flex-wrap gap-3">
              {['Apples', 'Milk', 'Organic', 'Dairy', 'Bakery', 'Eggs', 'Fruits'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-6 py-3 bg-white border border-gray-100 rounded-full text-sm font-bold text-gray-600 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all shadow-sm uppercase tracking-wider"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default Search;
