const mongoose = require('mongoose');
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/mydatabase';


async function connectDB() {
  try{
    await mongoose.connect(mongoURI)
    console.log('MongoDB connected successfully');
  }catch(err){
    console.error('MongoDB connection error:', err);
  }
}
module.exports = connectDB;