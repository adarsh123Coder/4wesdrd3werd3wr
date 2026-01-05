
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { PRIMARY_COLOR } from '../constants';

const { useNavigate } = ReactRouterDOM as any;

interface AuthProps {
  onAuth: () => void;
}

const Auth: React.FC<AuthProps> = ({ onAuth }) => {
  const navigate = useNavigate();

  const handleAuthSuccess = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onAuth();
    navigate('/shop');
  };

  return (
    <div className="flex-1 flex flex-col p-8 bg-white animate-in fade-in slide-in-from-bottom-5 duration-700">
      <header className="pt-20 pb-12 text-center">
        <h1 className="text-xl font-black text-gray-900 tracking-tight">Sign Up / Guest Access</h1>
      </header>

      <form onSubmit={handleAuthSuccess} className="space-y-4">
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Email/Phone"
            className="w-full bg-[#ecf7f0] border-none rounded-xl py-5 px-6 outline-none focus:ring-2 focus:ring-green-400 text-gray-900 placeholder-[#7d9f8c] font-medium"
            required
          />
          <input 
            type="password" 
            placeholder="Password"
            className="w-full bg-[#ecf7f0] border-none rounded-xl py-5 px-6 outline-none focus:ring-2 focus:ring-green-400 text-gray-900 placeholder-[#7d9f8c] font-medium"
            required
          />
        </div>
        
        <div className="pt-6">
          <button 
            type="submit"
            className="w-full py-5 rounded-xl font-black text-gray-900 text-base transition-all active:scale-95 shadow-lg shadow-green-100 uppercase tracking-widest"
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            Sign Up
          </button>
        </div>

        <button 
          type="button"
          onClick={() => handleAuthSuccess()}
          className="w-full py-10 text-gray-900 font-black text-sm hover:text-green-600 transition-colors uppercase tracking-widest"
        >
          Continue as Guest
        </button>
      </form>

      <div className="mt-auto text-center pb-10">
        <p className="text-[#a1b9ad] text-xs font-bold uppercase tracking-widest">
          Grocer App • Modern Shopping
        </p>
      </div>
    </div>
  );
};

export default Auth;
