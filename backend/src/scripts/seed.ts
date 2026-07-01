import mongoose from 'mongoose';
import { Product } from '../models/Product';
import { connectDB } from '../config/db';
import { env } from '../config/env';

const seedProducts = [
  {
    name: 'iPhone 15 Pro Max',
    description: 'The ultimate iPhone with titanium design and A17 Pro chip.',
    price: 1199,
    stock: 50,
    category: 'Smartphones',
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'MacBook Pro 16"',
    description: 'Supercharged by M3 Max. The most advanced Mac ever.',
    price: 2499,
    stock: 25,
    category: 'Laptops',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Industry leading noise canceling wireless headphones.',
    price: 398,
    stock: 100,
    category: 'Audio',
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'iPad Pro 12.9"',
    description: 'The ultimate iPad experience with the M2 chip.',
    price: 1099,
    stock: 40,
    category: 'Tablets',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'Apple Watch Ultra 2',
    description: 'The most rugged and capable Apple Watch pushes the limits again.',
    price: 799,
    stock: 60,
    category: 'Wearables',
    images: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'Logitech MX Master 3S',
    description: 'Advanced wireless mouse with ultra-fast scrolling.',
    price: 99,
    stock: 150,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'Nintendo Switch OLED',
    description: 'Play at home or on the go with a vibrant OLED screen.',
    price: 349,
    stock: 80,
    category: 'Gaming',
    images: ['https://images.unsplash.com/photo-1612036782180-6f0b6ce846ce?q=80&w=800&auto=format&fit=crop'],
  },
  {
    name: 'LG C3 65" OLED TV',
    description: 'Experience pure black and infinite contrast.',
    price: 1699,
    stock: 15,
    category: 'Televisions',
    images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&auto=format&fit=crop'],
  }
];

const seedData = async () => {
  try {
    await connectDB();
    console.log('Clearing existing products...');
    await Product.deleteMany({});
    
    console.log('Injecting seed data...');
    await Product.insertMany(seedProducts);
    
    console.log(`Successfully seeded ${seedProducts.length} products!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
