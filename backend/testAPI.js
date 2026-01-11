import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';
import User from './models/User.js';
import connectDB from './db.js';

dotenv.config();

const testAPI = async () => {
  try {
    await connectDB();
    console.log('✅ Database connected successfully');
    
    // Test 1: Check if products exist
    const productCount = await Product.countDocuments();
    console.log(`📦 Products in database: ${productCount}`);
    
    if (productCount > 0) {
      // Show sample products by category
      const categories = await Product.distinct('category');
      console.log(`📂 Categories available: ${categories.join(', ')}`);
      
      for (const category of categories) {
        const count = await Product.countDocuments({ category });
        console.log(`   - ${category}: ${count} products`);
      }
      
      // Show a few sample products
      const sampleProducts = await Product.find().limit(3);
      console.log('\n📱 Sample products:');
      sampleProducts.forEach(product => {
        console.log(`   - ${product.name} (${product.category}) - $${product.price}`);
      });
    }
    
    // Test 2: Check if users exist
    const userCount = await User.countDocuments();
    console.log(`\n👥 Users in database: ${userCount}`);
    
    // Test 3: Test product filtering
    const mobileProducts = await Product.find({ category: 'Mobiles' });
    console.log(`📱 Mobile products: ${mobileProducts.length}`);
    
    if (mobileProducts.length > 0) {
      console.log('   Mobile products found:');
      mobileProducts.forEach(product => {
        console.log(`   - ${product.name} - $${product.price}`);
      });
    }
    
    console.log('\n✅ API Test completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ API Test failed:', error);
    process.exit(1);
  }
};

testAPI();
