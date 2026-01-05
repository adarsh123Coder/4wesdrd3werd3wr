
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Red Apples',
    price: 180,
    unit: 'kg',
    description: 'Crisp and juicy organic Kashmiri apples, picked at peak ripeness.',
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&q=80&w=600',
    category: 'Fruits'
  },
  {
    id: '2',
    name: 'Amul Organic Milk',
    price: 65,
    unit: 'L',
    description: 'Full-fat, hormone-free organic whole milk from pasture-raised cows.',
    image: 'https://images.unsplash.com/photo-1550583724-125581cc25fb?auto=format&fit=crop&q=80&w=600',
    category: 'Dairy'
  },
  {
    id: '3',
    name: 'Multigrain Bread',
    price: 55,
    unit: 'pkt',
    description: 'Freshly baked artisan whole wheat bread with a nutty flavor and soft texture.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    category: 'Bakery'
  },
  {
    id: '4',
    name: 'Farm Fresh Eggs',
    price: 84,
    unit: '6 pcs',
    description: 'Large brown eggs from free-range chickens, rich in Omega-3.',
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=600',
    category: 'Dairy'
  },
  {
    id: '5',
    name: 'Premium Avocado',
    price: 250,
    unit: 'pc',
    description: 'Creamy Hass avocados, perfectly ripe and ready for your favorite guacamole.',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=600',
    category: 'Fruits'
  },
  {
    id: '6',
    name: 'Robusta Bananas',
    price: 60,
    unit: 'doz',
    description: 'Sweet and energetic Cavendish bananas, naturally wrapped for convenience.',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&q=80&w=600',
    category: 'Fruits'
  }
];

export const PRIMARY_COLOR = '#00FF66';
export const CURRENCY = '₹';
