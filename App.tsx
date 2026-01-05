
import React, { useState, useMemo, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import Home from './screens/Home';
import ProductDetail from './screens/ProductDetail';
import Cart from './screens/Cart';
import Checkout from './screens/Checkout';
import Auth from './screens/Auth';
import Categories from './screens/Categories';
import Search from './screens/Search';
import { CartItem, Product } from './types';
import { PRODUCTS } from './constants';

const { HashRouter, Routes, Route, Navigate, useLocation } = ReactRouterDOM as any;

const AppContent: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('grocer_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('grocer_auth') === 'true';
  });

  const [orders, setOrders] = useState<any[]>(() => {
    const saved = localStorage.getItem('grocer_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('grocer_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('grocer_auth', isAuthenticated.toString());
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('grocer_orders', JSON.stringify(orders));
  }, [orders]);

  const location = useLocation();

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (orderDetails: any) => {
    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: cartTotal + 30,
      ...orderDetails
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const cartTotal = useMemo(() => 
    cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    [cart]
  );

  const cartCount = useMemo(() => 
    cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-hidden flex flex-col">
      <Routes location={location} key={location.pathname}>
        {/* If not authenticated, always show Auth first */}
        <Route path="/" element={isAuthenticated ? <Navigate to="/shop" replace /> : <Auth onAuth={() => setIsAuthenticated(true)} />} />
        <Route path="/auth" element={<Auth onAuth={() => setIsAuthenticated(true)} />} />
        
        {/* Protected Routes */}
        <Route path="/shop" element={isAuthenticated ? <Home products={PRODUCTS} cartCount={cartCount} /> : <Navigate to="/auth" replace />} />
        <Route path="/categories" element={isAuthenticated ? <Categories products={PRODUCTS} /> : <Navigate to="/auth" replace />} />
        <Route path="/search" element={isAuthenticated ? <Search products={PRODUCTS} /> : <Navigate to="/auth" replace />} />
        <Route path="/product/:id" element={isAuthenticated ? <ProductDetail products={PRODUCTS} onAddToCart={addToCart} cart={cart} /> : <Navigate to="/auth" replace />} />
        <Route path="/cart" element={isAuthenticated ? <Cart cart={cart} updateQuantity={updateQuantity} total={cartTotal} /> : <Navigate to="/auth" replace />} />
        <Route path="/checkout" element={isAuthenticated && cart.length > 0 ? <Checkout total={cartTotal} onOrderPlaced={placeOrder} /> : <Navigate to="/auth" replace />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
