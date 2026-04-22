import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Ignore exit during dev to avoid crashing tests if mongodb not configured
    // process.exit(1); 
  }
};

export default connectDB;
