import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';
import User from './models/User.js';
import connectDB from './db.js';

dotenv.config();

const sampleProducts = [
  // Home Category
  {
    name: "Smart LED TV 55-inch",
    description: "4K Ultra HD Smart TV with HDR, built-in streaming apps, and voice control.",
    price: 699.99,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Samsung",
    countInStock: 15
  },
  {
    name: "Coffee Maker Machine",
    description: "Programmable coffee maker with thermal carafe, auto-brew timer, and pause-and-serve.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Cuisinart",
    countInStock: 25
  },
  {
    name: "Air Purifier HEPA",
    description: "True HEPA air purifier removes 99.97% of allergens, dust, and pollutants. Quiet operation.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Dyson",
    countInStock: 20
  },
  {
    name: "Robot Vacuum Cleaner",
    description: "Smart robot vacuum with mapping technology, app control, and automatic charging.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Roomba",
    countInStock: 18
  },
  {
    name: "Decorative Table Lamp",
    description: "Modern ceramic table lamp with fabric shade, perfect for living room or bedroom.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    category: "Home",
    brand: "IKEA",
    countInStock: 30
  },
  {
    name: "Kitchen Blender Set",
    description: "High-performance blender with multiple cups and blades for smoothies and food prep.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=400&fit=crop",
    category: "Home",
    brand: "NutriBullet",
    countInStock: 22
  },
  {
    name: "Throw Pillow Set",
    description: "Set of 4 decorative throw pillows with removable covers in modern patterns.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Home",
    brand: "West Elm",
    countInStock: 35
  },
  {
    name: "Essential Oil Diffuser",
    description: "Ultrasonic aromatherapy diffuser with LED lights and timer settings for relaxation.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Home",
    brand: "InnoGear",
    countInStock: 40
  },

  // Shoes Category
  {
    name: "Running Shoes Pro",
    description: "Professional running shoes with advanced cushioning and breathable mesh upper.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Nike",
    countInStock: 30
  },
  {
    name: "Leather Dress Shoes",
    description: "Classic oxford dress shoes made from genuine leather, perfect for formal occasions.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Cole Haan",
    countInStock: 15
  },
  {
    name: "Women's High Heels",
    description: "Elegant pointed-toe high heels with comfortable padding and stylish design.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Jimmy Choo",
    countInStock: 20
  },
  {
    name: "Casual Sneakers",
    description: "Comfortable canvas sneakers perfect for everyday wear with classic styling.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Converse",
    countInStock: 45
  },
  {
    name: "Hiking Boots",
    description: "Waterproof hiking boots with ankle support and durable sole for outdoor adventures.",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Timberland",
    countInStock: 25
  },
  {
    name: "Ballet Flats",
    description: "Comfortable ballet flats with soft leather upper and flexible sole for all-day wear.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Tory Burch",
    countInStock: 28
  },
  {
    name: "Winter Boots",
    description: "Insulated winter boots with waterproof exterior and warm lining for cold weather.",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "UGG",
    countInStock: 18
  },
  {
    name: "Sports Sandals",
    description: "Adjustable sports sandals with arch support and quick-dry straps for active lifestyle.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Teva",
    countInStock: 32
  }
];

const populateDatabase = async () => {
  try {
    await connectDB();
    
    // Create or find admin user
    let adminUser = await User.findOne({ email: 'admin@eshop.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@eshop.com',
        password: 'admin123',
        isAdmin: true
      });
      console.log('Created admin user');
    }
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Add user field to all sample products
    const productsWithUser = sampleProducts.map(product => ({
      ...product,
      user: adminUser._id
    }));
    
    // Add sample products
    const createdProducts = await Product.insertMany(productsWithUser);
    console.log(`Added ${createdProducts.length} sample products`);
    
    console.log('Database populated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error populating database:', error);
    process.exit(1);
  }
};

populateDatabase();
