
import React, { useState } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Home as HomeIcon } from 'lucide-react';
import { PRIMARY_COLOR, CURRENCY } from '../constants';
import BottomNav from '../components/BottomNav';

const { useNavigate, Link } = ReactRouterDOM as any;

interface CheckoutProps {
  total: number;
  onOrderPlaced: (details: any) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ total, onOrderPlaced }) => {
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);
  const [phone, setPhone] = useState(localStorage.getItem('grocer_phone') || '');
  const [address, setAddress] = useState(localStorage.getItem('grocer_address') || '');
  const [errors, setErrors] = useState<string[]>([]);
  
  const deliveryFee = 30;
  const finalTotal = total + deliveryFee;

  const handlePlaceOrder = () => {
    const newErrors = [];
    if (!phone.trim()) newErrors.push('Phone is required');
    if (!address.trim()) newErrors.push('Address is required');

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    localStorage.setItem('grocer_phone', phone);
    localStorage.setItem('grocer_address', address);

    onOrderPlaced({ phone, address });
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in-95 duration-500">
        <CheckCircle2 size={80} color={PRIMARY_COLOR} className="mb-6 animate-bounce" />
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4 text-black">Order Successful!</h2>
        <p className="text-gray-500 mb-10 leading-relaxed font-medium">
          Your groceries are on their way. We'll contact you at {phone}.
        </p>
        <button 
          onClick={() => navigate('/shop')}
          className="w-full py-5 rounded-3xl font-bold text-gray-900 shadow-xl uppercase tracking-widest"
          style={{ backgroundColor: PRIMARY_COLOR }}
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col animate-in slide-in-from-bottom-10 duration-500 pb-32 bg-white">
      <header className="px-6 pt-8 pb-4 flex items-center justify-between bg-white sticky top-0 z-10 border-b border-gray-50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-black">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Checkout</h1>
        </div>
        <Link to="/shop" className="p-2 bg-gray-50 rounded-full text-gray-600 hover:text-green-600 transition-colors">
          <HomeIcon size={20} />
        </Link>
      </header>

      <div className="px-6 py-6 space-y-8 overflow-y-auto">
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-gray-900">Delivery Details</h2>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors([]);
              }}
              placeholder="+91 00000 00000"
              className="w-full bg-gray-50 border border-transparent rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-green-400 focus:bg-white transition-all shadow-inner text-black font-bold" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Address</label>
            <textarea 
              rows={3}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setErrors([]);
              }}
              placeholder="House No, Street, Landmark..."
              className="w-full bg-gray-50 border border-transparent rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-green-400 focus:bg-white transition-all resize-none shadow-inner text-black font-bold" 
            />
          </div>

          {errors.length > 0 && (
            <div className="bg-red-50 p-4 rounded-xl border border-red-100">
              {errors.map(err => <p key={err} className="text-xs text-red-600 font-bold">• {err}</p>)}
            </div>
          )}
        </section>

        <section className="bg-gray-50 p-6 rounded-[30px] space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-gray-500 font-bold">
              <span>Items Total</span>
              <span className="text-black">{CURRENCY}{total.toFixed(0)}</span>
            </div>
            <div className="flex justify-between items-center text-gray-500 font-bold">
              <span>Delivery Fee</span>
              <span className="text-black">{CURRENCY}{deliveryFee.toFixed(0)}</span>
            </div>
            <div className="pt-4 border-t border-gray-200 flex justify-between items-center text-gray-900 font-black text-2xl">
              <span>Grand Total</span>
              <span>{CURRENCY}{finalTotal.toFixed(0)}</span>
            </div>
          </div>
        </section>

        <div className="bg-green-50 p-6 rounded-[30px] flex items-center gap-4 border border-green-100">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="font-black text-green-900 uppercase text-sm tracking-tight">Cash on Delivery</p>
            <p className="text-xs text-green-700 font-bold uppercase tracking-widest opacity-70">Secured Payment</p>
          </div>
        </div>

        <button 
          onClick={handlePlaceOrder}
          className="w-full py-5 rounded-2xl font-black text-gray-900 text-lg transition-all active:scale-95 hover:brightness-105 shadow-2xl shadow-green-100 uppercase tracking-widest"
          style={{ backgroundColor: PRIMARY_COLOR }}
        >
          Confirm Order
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Checkout;
