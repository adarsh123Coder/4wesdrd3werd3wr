
import React from 'react';
import { Product } from '../types';
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronRight, Home as HomeIcon } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const { Link } = ReactRouterDOM as any;

const Categories: React.FC<{ products: Product[] }> = ({ products }) => {
  const categories = Array.from(new Set(products.map(p => p.category)));
  
  const categoryImages: Record<string, string> = {
    'Fruits': 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400',
    'Dairy': 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&q=80&w=400',
    'Bakery': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400'
  };

  return (
    <div className="flex-1 flex flex-col pb-32 animate-in fade-in duration-500 bg-white">
      <header className="px-6 pt-8 pb-6 flex justify-between items-center bg-white sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">All Categories</h1>
        <Link to="/shop" className="p-2 bg-gray-50 rounded-full text-gray-600">
          <HomeIcon size={20} />
        </Link>
      </header>
      
      <div className="px-6 space-y-6">
        {categories.map((cat) => (
          <Link 
            key={cat} 
            to="/shop" 
            className="group relative h-40 rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 block"
          >
            <img 
              src={categoryImages[cat] || 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400'} 
              className="w-full h-full object-cover brightness-[0.8] group-hover:scale-110 transition-transform duration-700"
              alt={cat}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-between px-10">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight uppercase italic">{cat}</h2>
                <p className="text-white/70 text-xs font-bold tracking-widest mt-1">EXPLORE ITEMS</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 shadow-xl group-hover:bg-green-500 group-hover:text-white transition-colors">
                <ChevronRight size={24} />
              </div>
            </div>
          </Link>
        ))}
      </div>
      <BottomNav />
    </div>
  );
};

export default Categories;
