import { connect } from 'mongoose';

const connectDB = async (mongoUri) => {
  try {
    await connect(process.env.MONGO_URI, {
      // options are handled automatically in Mongoose 6+
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

export default connectDB;
 
