import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js'; // Use the correct model file name

dotenv.config();

const deleteUser = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const email = 'xyz@gmail.com'; // Change to the email you want to delete

  const result = await User.deleteOne({ email });
  if (result.deletedCount > 0) {
    console.log('User deleted successfully.');
  } else {
    console.log('No user found with that email.');
  }
  process.exit();
};

deleteUser();
