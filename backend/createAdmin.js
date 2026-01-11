import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';   // Make sure this matches your actual model file name
import readline from 'readline';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const askQuestion = (q) => new Promise((resolve) => rl.question(q, resolve));

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const name = await askQuestion('Enter admin name: ');
  const email = await askQuestion('Enter admin email: ');
  const password = await askQuestion('Enter admin password: ');

  const userExists = await User.findOne({ email });
  if (userExists) {
    console.log('Admin user already exists!');
    rl.close();
    process.exit();
  }

  const admin = await User.create({
    name,
    email,
    password, // plain text!
    isAdmin: true,
  });

  console.log('Admin user created:', admin);
  rl.close();
  process.exit();
};

createAdmin();