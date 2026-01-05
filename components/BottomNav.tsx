
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Home, LayoutGrid, ShoppingCart, Search } from 'lucide-react';
import { PRIMARY_COLOR } from '../constants';

const { Link, useLocation } = ReactRouterDOM as any;

const BottomNav: React.FC = () => {
  const location = useLocation();
  const activeColor = PRIMARY_COLOR;
  
  const navItems = [
    { icon: Home, label: 'Shop', path: '/shop' },
    { icon: LayoutGrid, label: 'Categories', path: '/categories' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-6 py-4 flex justify-around items-center z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.02)] rounded-t-[30px]">
      {navItems.map((item, idx) => {
        const isActive = location.pathname.startsWith(item.path);
        const Icon = item.icon;
        
        return (
          <Link 
            key={idx} 
            to={item.path} 
            className="flex flex-col items-center gap-1.5 transition-all active:scale-90"
          >
            <div className={`p-1 transition-colors duration-300 ${isActive ? 'text-green-600' : 'text-gray-400'}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span 
              className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-green-600' : 'text-gray-400'}`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
