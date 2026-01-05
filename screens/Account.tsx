
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { 
  ShoppingBag, 
  MapPin, 
  CreditCard, 
  Bell, 
  LogOut, 
  ChevronRight, 
  ShieldCheck, 
  HelpCircle,
  Heart,
  Home as HomeIcon
} from 'lucide-react';
import { PRIMARY_COLOR } from '../constants';
import BottomNav from '../components/BottomNav';

const { useNavigate, Link } = ReactRouterDOM as any;

interface AccountProps {
  onLogout: () => void;
  orderCount: number;
}

const Account: React.FC<AccountProps> = ({ onLogout, orderCount }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/auth');
  };

  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', sub: `${orderCount} orders placed` },
    { icon: Heart, label: 'Favorites', sub: 'Your saved items' },
    { icon: MapPin, label: 'Delivery Address', sub: 'Home, Office, others' },
    { icon: CreditCard, label: 'Payment Methods', sub: 'Cards, Wallet, Cash' },
    { icon: Bell, label: 'Notifications', sub: 'Promos, Order updates' },
    { icon: ShieldCheck, label: 'Privacy & Security', sub: '2FA, Password' },
    { icon: HelpCircle, label: 'Help & Support', sub: 'Live chat, FAQ' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#fdfdfd] pb-24 animate-in fade-in slide-in-from-right-10 duration-500">
      {/* Header with Home Button */}
      <div className="pt-8 px-6 flex justify-between items-center bg-white">
        <h1 className="text-xl font-bold text-gray-900">Account</h1>
        <Link to="/shop" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:text-green-600 transition-colors">
          <HomeIcon size={20} />
        </Link>
      </div>

      {/* Profile Header */}
      <div className="pt-6 px-6 pb-8 bg-white border-b border-gray-50">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
                 alt="User Avatar"
                 className="w-full h-full object-cover"
               />
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Alex Johnson</h2>
            <p className="text-gray-500 text-sm font-medium">alex.j@example.com</p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-full border border-green-100">
              <Sparkles size={12} className="text-green-600" />
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-wider">Premium Member</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mt-8">
          <div className="bg-gray-50 p-4 rounded-2xl text-center">
            <p className="text-xs font-medium text-gray-400 mb-1">Orders</p>
            <p className="text-lg font-bold text-gray-900">{orderCount}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl text-center border-x border-white">
            <p className="text-xs font-medium text-gray-400 mb-1">Points</p>
            <p className="text-lg font-bold text-gray-900">1,250</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl text-center">
            <p className="text-xs font-medium text-gray-400 mb-1">Savings</p>
            <p className="text-lg font-bold text-gray-900">₹450</p>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="px-6 pt-6 space-y-2 flex-1 overflow-y-auto custom-scrollbar">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-4">Account Settings</h3>
        
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            className="w-full flex items-center gap-4 p-4 rounded-3xl hover:bg-gray-50 active:scale-[0.98] transition-all group"
          >
            <div className="w-11 h-11 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 shadow-sm group-hover:text-green-600 group-hover:border-green-100 transition-colors">
              <item.icon size={20} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-gray-900">{item.label}</p>
              <p className="text-[11px] text-gray-400 font-medium">{item.sub}</p>
            </div>
            <ChevronRight size={18} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
          </button>
        ))}

        <div className="pt-6 pb-4">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 py-5 rounded-3xl bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors active:scale-95"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

const Sparkles = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m12 3 1.912 4.108 4.498.654-3.255 3.174.769 4.474L12 13.5l-3.924 2.06.769-4.474-3.255-3.174 4.498-.654L12 3z" />
  </svg>
);

export default Account;
