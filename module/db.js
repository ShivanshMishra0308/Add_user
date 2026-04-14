import mongoose from 'mongoose';

export async function connectDB(){
  try{
    await mongoose.connect("mongodb://127.0.0.1:27017/myapp");
    console.log('Connected to MongoDB');
  } catch (error) {
    console.log("Not connected to MongoDB");
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

export default connectDB;