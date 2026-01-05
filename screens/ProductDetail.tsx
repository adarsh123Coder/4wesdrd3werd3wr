
import React, { useState } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, Share2, Minus, Plus } from 'lucide-react';
import { Product, CartItem } from '../types';
import { PRIMARY_COLOR, CURRENCY } from '../constants';
import BottomNav from '../components/BottomNav';

const { useParams, useNavigate } = ReactRouterDOM as any;

interface ProductDetailProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
  cart: CartItem[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products, onAddToCart, cart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/')} className="text-green-600 font-semibold underline">
          Go back home
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="flex-1 flex flex-col relative pb-32 animate-in fade-in slide-in-from-right-10 duration-500">
      <div className="absolute top-8 left-0 right-0 px-6 flex justify-between items-center z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-all active:scale-90"
        >
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <button className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-all active:scale-90">
          <Share2 size={24} className="text-gray-900" />
        </button>
      </div>

      <div className="w-full aspect-[4/5] bg-gray-100 shadow-inner">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="px-6 pt-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
        <p className="text-gray-500 leading-relaxed text-sm mb-8">
          {product.description}
        </p>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Price</h3>
            <p className="text-xl font-bold text-gray-800">{CURRENCY}{product.price.toFixed(0)} / {product.unit}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Quantity</h3>
            <div className="flex items-center gap-6">
              <span className="text-gray-500 font-medium">1 {product.unit}</span>
              <div className="flex items-center bg-gray-50 rounded-full px-2 py-1">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100 transition-all disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100 transition-all"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={handleAddToCart}
          className="w-full mt-10 py-5 rounded-3xl font-bold text-black text-lg transition-all active:scale-95 hover:brightness-105 shadow-xl shadow-green-100"
          style={{ backgroundColor: PRIMARY_COLOR }}
        >
          Add to Cart
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default ProductDetail;
